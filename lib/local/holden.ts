import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * HOLDEN, MA.
 * Sources opened: EPA RRP page (epa.gov/lead/renovation-repair-and-painting-program);
 * Wikipedia: Holden, Massachusetts and Holden Center Historic District (NRHP 1977,
 * boundary increase 1995). Town site holdenma.gov and mass.gov were unreachable,
 * so no local ordinance or state-rule claims are made.
 */

const RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — RRP Program',
  rules: [
    'EPA says anyone paid to do work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978 must be certified in lead-safe work practices.',
    'The certification requirement covers all firms, including sole proprietorships, and their employees must be trained as certified renovators or by one on the job.',
    'In general the rule does not apply to homeowners working on their own pre-1978 home, but it does apply if you rent all or part of it, run a childcare center in it, or flip homes for profit.',
    'Massachusetts is listed by EPA as an authorized state that runs its own RRP program, so confirm current state requirements before a pre-1978 job starts.',
  ],
};

const RRP_INT: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — RRP Program',
  rules: [
    'On EPA’s program page, the trigger is paid work that disturbs painted surfaces in a home built before 1978.',
    'Inside a house, that covers sanding window casings, scraping baseboards and opening up old plaster walls.',
    'The page says employees must be trained as certified renovators, or trained on the job by one.',
    'A homeowner repainting their own place is generally outside the rule, unless part of it is rented out.',
  ],
};

const RRP_EXT: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — RRP Program',
  rules: [
    'EPA’s page names homes, childcare facilities and preschools built before 1978 as the places where paid paint-disturbing work needs a certified firm.',
    'Scraping a clapboard house back to bare wood falls squarely inside that description.',
    'The certification applies to every firm, down to one-person companies.',
    'EPA also points out that Massachusetts runs its own authorized version of the program.',
  ],
};

const RRP_CAB: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — RRP Program',
  rules: [
    'The program page ties the rule to the year of construction, not the room: a pre-1978 kitchen counts like any other part of the house.',
    'Sanding or stripping old painted cabinet doors is work that disturbs paint, so certification applies when someone is paid to do it.',
    'Renters are protected too: a landlord doing this work in a pre-1978 rental must follow the rule.',
    'The page recommends that owners hire a lead-safe certified contractor rather than guess.',
  ],
};

const RRP_COM: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — RRP Program',
  rules: [
    'EPA’s page says the rule reaches rental housing and child-occupied facilities, not just owner-occupied homes.',
    'A property manager who performs paint-disturbing work in pre-1978 housing has to become a certified firm.',
    'Childcare centers and preschools built before 1978 may only be renovated by lead-safe certified firms.',
    'The page does not address purely commercial buildings, so ask the contractor how yours is treated.',
  ],
};

const RRP_HUB: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — RRP Program',
  rules: [
    'Under EPA’s program, any paid work that disturbs paint in housing built before 1978 requires a lead-safe certified firm.',
    'Training providers must be EPA-accredited, or accredited by an authorized state program.',
    'Massachusetts appears on EPA’s list of states running their own program.',
    'Whatever the service, the age of the building is the first question to settle.',
  ],
};

export const holdenProfile: CityProfile = {
  slug: 'holden',
  county: 'Worcester County',
  zips: ['01520 (Holden)', '01522 (Jefferson)'],
  areas: ['Holden Center', 'Jefferson', 'Eagleville mill village'],
  housing:
    'Holden counted 7,439 housing units in 2020. Reported median build years run from about 1968 to 1975 depending on the source, so most homes are mid-to-late twentieth-century. Pre-1940 housing is a small share, concentrated around the village center and the Jefferson mill housing. Older homes there include a Cape-style house on Boyden Road that may be the oldest in town.',
  ground:
    'The town sits on hills and river valleys, including the Quinapoxet River, at about 860 feet of elevation. It covers 36.2 square miles and borders Rutland, Princeton, Sterling, West Boylston, Worcester and Paxton.',
  landmarks: [
    'Holden Center Historic District (National Register, 1977, enlarged 1995)',
    '1836 town hall and 1789 First Congregational Church',
    'Eagleville Historic District in Jefferson (mill village, dam c. 1850)',
    'Mass Central Rail Trail',
    'Alden Research Laboratory',
    'Quinapoxet River',
  ],
  roads: ['Route 122A'],
  permits: [RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'holden/interior-painting',
  title: 'Interior Painting in Holden, MA | Mass Painters Pro',
  description:
    'Interior painting for Holden, MA homes: mid-century capes to 1980s colonials, trim and plaster prep, and lead-safe steps for pre-1978 houses.',
  h1: 'Interior Painting for Holden, Massachusetts Homes',
  lede:
    'Walls, ceilings and trim in the houses Holden actually has: postwar capes and ranches, split-levels, and older village homes with a century of paint on the woodwork.',
  intro: [
    'Most Holden interiors were painted by someone else first, and that history decides how a repaint goes. The town counted 7,439 housing units in 2020, and published median build years land between roughly 1968 and 1975. That means a lot of houses where the original builder-grade flat paint has been touched up, patched and recoated for fifty years.',
    'A smaller group of homes is much older. Around Holden Center and in Jefferson there are houses from the 1800s, some with plaster walls, deep window casings and trim that has taken many coats. The prep for those rooms looks nothing like the prep for a 1990s drywall colonial, and the estimate should say which one you have.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading the Age of Your Holden House Before Anyone Opens a Can',
      paragraphs: [
        'A house built in the 1960s or early 1970s usually has drywall walls, hollow-core doors and trim that was finished fast. Common findings are nail pops, tape seams that show through glossy paint, and ceiling texture that was sprayed on and never touched since. Those are cheap to fix properly, but only if the prep is planned instead of rushed.',
        'Houses from the 1980s and 1990s tend to have larger open rooms, tall foyers and cathedral ceilings. Height changes the job more than the square footage does, because staging, cut-in lines near vaulted ceilings and lighting angles all affect how the finish reads.',
        'Pre-1940 homes near the village center bring plaster, wide baseboards and layered paint. Plaster cracks move seasonally, and hairline cracks return if they are only skimmed with paint. Ask what the plan is for cracks before comparing numbers.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Room-by-Room Sequence for an Occupied Holden House',
      intro: 'Most families stay in the house during an interior repaint. This order keeps the disruption to a few rooms at a time.',
      steps: [
        { title: 'Walk the house and mark what is real', desc: 'Every room is checked for cracks, stains, peeling and moisture marks. A brown ring on a ceiling is a roof or plumbing question to settle before paint covers it.' },
        { title: 'Empty the center, cover the rest', desc: 'Furniture is pulled to the middle and draped. Floors get breathable protection, and heat registers and outlets are covered or removed.' },
        { title: 'Patch, sand and spot-prime', desc: 'Holes and seams are filled and sanded flush, and stains are sealed with a primer that blocks them from bleeding through the new coat.' },
        { title: 'Ceilings first, then walls', desc: 'Painting top-down keeps drips off finished surfaces. Walls get two coats, with the first allowed to cure before the second.' },
        { title: 'Trim and doors last', desc: 'Casings, baseboards and doors get a harder-wearing sheen and are painted after walls so edges stay clean.' },
        { title: 'Walk-through with a pencil', desc: 'Touch-ups are marked together, in daylight and then under lamp light, before furniture goes back.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Interiors in Holden: What EPA Says About Disturbed Paint',
      intro: 'If your home predates 1978, sanding and scraping interior paint can release lead dust. This rule is why the question comes up in estimates.',
      permit: RRP_INT,
    },
    {
      kind: 'cards',
      heading: 'Problem Surfaces We Plan For in Holden Houses',
      items: [
        { title: 'Glossy builder paint on trim', text: 'Old gloss does not hold new paint unless it is scuff-sanded or de-glossed. Skipping it is why trim paint chips at the first door slam.' },
        { title: 'Cold-wall condensation near windows', text: 'Holden sits at roughly 860 feet and winters are hard. Single-pane windows and exterior corners can sweat, leaving mildew spots that need cleaning and a mildew-resistant coating.' },
        { title: 'Wood stove and fireplace soot', text: 'Rooms near chimneys pick up soot film that bleeds through ordinary paint. It has to be washed and sealed first.' },
        { title: 'Kitchen and bath grease or steam', text: 'Cooking residue and shower steam break down finishes. A scrubbable sheen and proper degreasing matter more than the color.' },
        { title: 'Stair rails and tall walls', text: 'Open stairwells in split-levels and colonials need ladders or scaffold planks, which changes setup and safety planning.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheens by Room for a Family Home in Town',
      intro: 'Sheen controls how much wall flaws show and how well a surface wipes clean.',
      columns: ['Room', 'Typical sheen', 'Reason'],
      rows: [
        ['Ceilings', 'Flat', 'Hides roller marks and minor surface flaws.'],
        ['Living and bedrooms', 'Matte or eggshell', 'Forgiving on 1970s drywall seams while still cleanable.'],
        ['Hallways and mudrooms', 'Satin', 'Takes scuffs from boots and backpacks and wipes down.'],
        ['Kitchens and baths', 'Satin or semi-gloss', 'Resists steam and splatter.'],
        ['Trim and doors', 'Semi-gloss', 'Hard film that survives hands and vacuums.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Sign for Interior Work in Holden',
      items: [
        'Does the estimate say what prep each room gets, not just the number of coats?',
        'Was the age of the house discussed, and is it pre-1978?',
        'If it is pre-1978, is the contractor certified in lead-safe work practices?',
        'How will cracks in plaster or drywall be repaired so they do not reopen?',
        'What happens to rooms where I still need to sleep or work?',
        'Who moves furniture and who is responsible for protecting floors?',
        'Which sheens are proposed room by room, and why?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Interior Work Around a Holden Year',
      items: [
        { title: 'Closed-window months', text: 'Closed windows mean fewer ventilation options. Low-odor coatings and a space heater-free plan for drying matter more.' },
        { title: 'Mud season entries', text: 'Windows can open again, which speeds curing and clears odors. Mud-season foot traffic is a reason to protect entry floors.' },
        { title: 'Humid July stretches', text: 'Humid stretches slow drying. Running a dehumidifier or air conditioning helps coats cure evenly.' },
        { title: 'Pre-holiday booking', text: 'A popular time before the holidays. Booking earlier leaves room for patch work if the walls turn out worse than expected.' },
      ],
    },
  ],
  faqs: [
    { q: 'Does my Holden house need lead-safe painting?', a: 'If it was built before 1978, EPA says paid work that disturbs painted surfaces has to be done by a firm certified in lead-safe work practices. A homeowner doing their own work generally is not covered, but ask any contractor about certification.' },
    { q: 'How should I prepare a room in a house I still live in?', a: 'Clear walls and small items, and expect furniture to be moved to the center and covered. Tell the painter about pets, anyone with breathing sensitivity, and any room you need open at night.' },
    { q: 'Can old plaster walls in a village-center house be painted without skim coating?', a: 'Often yes, if the plaster is sound. Loose areas and active cracks need repair first, because paint alone will not stop a crack from moving again.' },
    { q: 'Why does paint peel on the interior trim of my split-level?', a: 'Usually the earlier glossy coat was never sanded or primed correctly, or steam and moisture reached it. Proper de-glossing and a bonding primer address the first cause.' },
    { q: 'Is one color enough for a whole open-plan house?', a: 'It can be, but changes in light between rooms make the same color look different. Test large samples on two walls and check them morning and evening.' },
  ],
  links: [
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'Background on why pre-1978 houses need extra care.' },
    { label: 'Painting your Holden kitchen cabinets', href: '/holden/cabinet-refinishing', note: 'Often scheduled with an interior repaint.' },
    { label: 'Interior painting in Worcester', href: '/worcester/interior-painting', note: 'The neighboring city, with denser older housing.' },
    { label: 'Interior painting guide for Massachusetts', href: '/blog/complete-guide-interior-painting-massachusetts', note: 'Finishes, prep and planning in general terms.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Use the online form to describe your rooms.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'holden/exterior-painting',
  title: 'Exterior House Painting in Holden, MA | Hill Weather',
  description:
    'Exterior painting in Holden, MA: an 860-foot hilltop climate, wooded shade, old village clapboard and 1970s siding, with season windows and prep.',
  h1: 'Exterior House Painting in Holden, MA',
  lede:
    'Paint for a town that sits about 860 feet up, where wind, wet shade and long winters are what the finish actually has to survive.',
  intro: [
    'Holden is a hill town. Its elevation is about 860 feet, and the landscape is a run of hills and river valleys, including the Quinapoxet. For paint, the point is simple: exposed sides take wind-driven rain and ice, while wooded lots keep other sides damp and shaded for most of the year. One house can need two different kinds of attention.',
    'The housing is a mix too. Mid-century and later homes make up most of town, with vinyl, aluminum, wood clapboard and cedar shingle all common. Older houses around Holden Center and the Jefferson mill village carry wood siding with many generations of paint. Each material has its own failure pattern and its own prep.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'How Weather Breaks Down Paint on Hill-Town Houses',
      intro: 'These are the failure patterns to look for before you pick a color.',
      items: [
        { title: 'North-side algae and mildew', text: 'Shaded walls under oaks and pines stay damp. Green or black film builds up, and painting over it without washing just traps it.' },
        { title: 'Freeze-thaw at joints and butt ends', text: 'Water enters at cut ends of siding and trim, freezes and pushes paint off in strips. Caulk and primed ends are the cure, not extra coats.' },
        { title: 'Wind-driven rain on west and south faces', text: 'Open hilltop exposure bakes and soaks the same wall. Fading and chalking show up there first.' },
        { title: 'Ice dams and gutter overflow', text: 'Overflow runs down the wall and peels paint below the eaves. The gutter problem has to be fixed or the repaint will fail in the same place.' },
        { title: 'Deck and porch rail rot', text: 'Horizontal surfaces hold water. Soft wood needs repair or replacement before coating.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Realistic Exterior Painting Calendar for Holden',
      intro: 'Most coatings need dry surfaces and temperatures above a minimum on the label, so the usable season is shorter than the calendar suggests.',
      items: [
        { title: 'Pollen-season prep weeks', text: 'Surfaces are drying out and pollen is rising. Good for washing, scraping and repairs, with painting starting once nights stay mild.' },
        { title: 'Chasing the sun in midsummer', text: 'The core window. Morning dew and afternoon storms still interrupt, so painters follow the sun around the house.' },
        { title: 'Crisp-air curing, short days', text: 'Cooler, drier air helps coatings cure. The risk is short days and cold nights, so labels and forecasts decide each day.' },
        { title: 'Planning months, no outdoor coats', text: 'Not a painting season outdoors. Use it to plan, order materials and book a spring slot.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found in Holden and How Each Is Painted',
      columns: ['Siding', 'Typical prep', 'What to watch'],
      rows: [
        ['Wood clapboard on older village homes', 'Scrape loose paint, spot-prime bare wood, replace rotten boards, caulk joints.', 'Layered old paint may contain lead if the house predates 1978.'],
        ['Cedar shingles', 'Wash, let dry fully, then stain or paint as the existing finish dictates.', 'Shingles hold moisture in shade and need time to dry.'],
        ['Vinyl', 'Wash only. Paint is possible but limited by color choice.', 'Dark colors can warp vinyl by absorbing heat.'],
        ['Aluminum', 'Wash, remove chalk, prime bare metal, then coat.', 'Chalky residue must come off or the paint will not bond.'],
        ['Fiber-cement or engineered wood', 'Wash, prime cut edges, caulk seams.', 'Edges swell if left unsealed.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'What Proper Exterior Prep Looks Like Around a House Here',
      steps: [
        { title: 'Inspect from the ground and the ladder', desc: 'Siding, trim, window sills and fascia are checked for soft wood, open joints and old failed caulk.' },
        { title: 'Wash with the right method', desc: 'Low-pressure washing and a mildew cleaner clear algae and dirt without driving water behind the siding.' },
        { title: 'Scrape, sand and repair', desc: 'Loose coatings come off and rotted trim is replaced with primed material, not filled with paste.' },
        { title: 'Caulk and prime', desc: 'Exposed joints are sealed and bare wood is primed the same day so rain does not reach it.' },
        { title: 'Two finish coats', desc: 'Two coats of an exterior-grade finish, applied when the surface is dry and within the label’s temperature range.' },
        { title: 'Clean up and walk around', desc: 'Drop cloths, masking and debris come off, and any missed spots are marked together.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Painting Around the Holden Center Historic District',
      paragraphs: [
        'Holden Center is a National Register district, listed in 1977 and enlarged in 1995 to include residential parts of the village. It includes the 1836 town hall, the 1789 First Congregational Church and the 1835 First Baptist Church. National Register listing by itself does not control what a private owner paints, and no town page confirming a local color-review rule was verified here, so check with the town before choosing colors for a property in or near the district.',
        'Even where no review applies, older houses in the village reward restraint. Traditional color pairs, with a lighter body and darker trim, suit the age of the buildings better than high-contrast modern palettes.',
        'Jefferson’s Eagleville Historic District, a mill village centered on a dam from about 1850, has the same kind of older worker housing. Wood siding there often carries many generations of paint, and it is the first place to ask about lead-safe prep.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rule That Applies to Older Holden Exteriors',
      intro: 'Scraping and sanding exterior paint on a pre-1978 house is exactly the work the federal rule is about.',
      permit: RRP_EXT,
    },
    {
      kind: 'checklist',
      heading: 'Questions to Put to Any Exterior Painter',
      items: [
        'How will mildew and algae on shaded sides be treated before paint goes on?',
        'Which boards or trim will be replaced instead of painted over?',
        'What weather and temperature conditions will the crew refuse to paint in?',
        'Is the house pre-1978, and how will lead-safe practices be handled?',
        'What is the plan for gutters, downspouts and ice-dam damage?',
        'How will plants, decks and the driveway be protected?',
      ],
    },
  ],
  faqs: [
    { q: 'How often does a Holden house need to be repainted?', a: 'It depends on exposure, siding and the previous prep, so there is no fixed number. Sun- and wind-facing sides usually fail first, and checking for chalking, peeling and open joints each spring tells you more than the calendar.' },
    { q: 'What is the best month to paint the outside of a house at this elevation?', a: 'Late spring through early fall, when surfaces are dry and temperatures meet the paint label. Early morning dew can delay starts, so painters often work around the house with the sun.' },
    { q: 'Can I paint vinyl siding?', a: 'Often yes, but use a color similar to or lighter than the existing one. Darker colors absorb heat and can warp the panels, so ask what the paint maker allows for vinyl.' },
    { q: 'Does a National Register listing mean I cannot choose my own colors?', a: 'Not by itself. Federal listing generally does not restrict private owners painting their own homes. Local rules are separate, so confirm with the town for any property in the village center.' },
    { q: 'Why is paint peeling under my roof edge?', a: 'Most often it is water from an overflowing gutter, ice dam or leaking flashing. Repainting without fixing the source brings the peeling back in the same place.' },
  ],
  links: [
    { label: 'Why the paint choice matters in New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'How coatings cope with freeze-thaw and humidity.' },
    { label: 'Interior painting in Holden', href: '/holden/interior-painting', note: 'Many owners pair outside work with a few rooms inside.' },
    { label: 'Exterior painting in Shrewsbury', href: '/shrewsbury/exterior-painting', note: 'A nearby town with a different mix of housing ages.' },
    { label: 'Exterior painting in Worcester', href: '/worcester/exterior-painting', note: 'Triple-deckers and older siding to the south.' },
    { label: 'Ask for an exterior estimate', href: '/contact', note: 'Describe your siding and trim on the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'holden/cabinet-refinishing',
  title: 'Kitchen Cabinet Refinishing in Holden, MA',
  description:
    'Cabinet refinishing for Holden, MA kitchens: oak and maple boxes from the 1970s to 1990s, door and drawer prep, finish choices, and refinish vs. replace.',
  h1: 'Cabinet Refinishing for Holden Kitchens',
  lede:
    'A refinish for the oak, maple and painted cabinets that came with Holden’s suburban colonials, capes and split-levels.',
  intro: [
    'A typical Holden kitchen was installed during the long suburban build-out, when published median build years sit around 1968 to 1975 and housing kept growing afterward. Those kitchens often have solid face frames, plywood or particleboard boxes, and doors in oak, maple or a painted finish that has seen thirty years of daily use.',
    'The boxes are frequently in better shape than the finish. When the layout still works and the drawers slide, refinishing can change the look of the room without a gut renovation. The decision comes down to what is wrong with the cabinets, not how old they are.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: Deciding for Your Holden Kitchen',
      columns: ['Option', 'Good when', 'Not good when'],
      rows: [
        ['Refinish (clean, prep, prime, coat)', 'Boxes are sound, layout works, and only the finish is worn or dated.', 'Doors are warped, water-damaged or the layout needs to change.'],
        ['Reface (new doors, refinished frames)', 'You want a new door style but the boxes are fine.', 'Frames are cracked or moldings no longer match.'],
        ['Replace', 'Boxes are swollen, sagging, or the kitchen needs a new layout or more storage.', 'The cabinets are sound and the only goal is a color change.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Cabinet Refinish Moves Through a Working Kitchen',
      intro: 'Cabinets are usually done in a shop-like sequence, with some steps on site.',
      steps: [
        { title: 'Label and remove doors and drawers', desc: 'Every door gets a number that matches its opening. Hinges and pulls are bagged by position so everything returns where it started.' },
        { title: 'Degrease first', desc: 'Kitchen cabinets collect cooking film. If it is not removed, even the best primer can fail to bond.' },
        { title: 'Sand and fill', desc: 'Surfaces are scuffed for adhesion and dents or open grain are filled. Oak grain in particular either shows through or is filled, depending on the look you want.' },
        { title: 'Bonding primer', desc: 'A primer made for slick or previously finished surfaces goes on to anchor the topcoat.' },
        { title: 'Sprayed or brushed finish coats', desc: 'Two coats of a hard-wearing cabinet coating, with drying time between them and a light sand in between.' },
        { title: 'Reinstall and adjust', desc: 'Doors are rehung, hinges adjusted and the finish is checked in daylight before the job is signed off.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'What Holden Cabinet Eras Tend to Need',
      items: [
        { title: 'Honey oak from the 1980s and 1990s', text: 'Open grain and orange tone. Refinishers either fill the grain for a smooth painted look or leave it for texture; both are choices to make up front.' },
        { title: 'Painted cabinets from the 1960s and 1970s', text: 'Often thick layers of oil paint with chips at edges. Stripping or heavy sanding may be needed, and lead-safe practices apply if the house predates 1978.' },
        { title: 'Maple or birch with a clear finish', text: 'The wood is smooth, so adhesion depends on thorough scuffing. Yellowing clear coats can be recoated or changed to paint.' },
        { title: 'Peeling thermofoil panels', text: 'Peeling thermofoil cannot be painted reliably. Those doors usually need replacing, with the boxes refinished to match.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Layout, Hardware and the Small Decisions That Show',
      paragraphs: [
        'Holden’s split-levels and colonials often have galley or L-shaped kitchens with a small eat-in area. Because the footprint does not change in a refinish, the visible gains come from color, sheen and hardware. A pull that is two inches wider than the old one needs new holes, and the old holes need filling and finishing, so decide the hardware before the doors are prepped.',
        'Soft-close hinges and drawer slides can be added during the same visit when the existing ones are worn. That is often a better use of money than a new color alone, because sticking drawers are what people notice daily.',
        'Dark colors show fingerprints and dust more than medium tones. A satin sheen is a common compromise: forgiving enough to hide minor marks and hard enough to wipe.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask About Cabinet Work in Your Kitchen',
      items: [
        'Will doors and drawers be removed and finished off the boxes, or sprayed in place?',
        'What primer and topcoat system is proposed, and is it meant for kitchens?',
        'How will oak grain be handled, filled or left visible?',
        'Which surfaces are being refinished: frames, doors, drawer fronts and boxes inside?',
        'Is the house pre-1978, and if so, how will lead-safe handling work?',
        'How long will the kitchen be unusable, and what is the plan for dust control?',
        'What cure time is needed before heavy use, and how should the surface be cleaned?',
      ],
    },
    {
      kind: 'permit',
      heading: 'Older Holden Kitchens: When Cabinet Prep Meets the Lead Rule',
      intro: 'Sanding old painted cabinets in a pre-1978 house is paint-disturbing work, so the federal rule can apply.',
      permit: RRP_CAB,
    },
    {
      kind: 'seasons',
      heading: 'Scheduling a Kitchen Refinish Around Holden Life',
      items: [
        { title: 'Sealed-house curing', text: 'Windows stay closed, so fumes and dust need a plan. Heat and low humidity are good for curing if the room is kept steady.' },
        { title: 'Before cookout season', text: 'A common pick before graduation parties and outdoor cooking season. Open windows help with odors.' },
        { title: 'Dehumidifier weeks', text: 'Humidity slows cure. Air conditioning or a dehumidifier keeps the finish from staying soft.' },
        { title: 'Holiday deadline', text: 'Often chosen to finish before the holidays. Allow extra days so the surface can harden before heavy use.' },
      ],
    },
  ],
  faqs: [
    { q: 'Can my 1990s oak cabinets in Holden be painted so they look smooth?', a: 'Yes, but the open grain will telegraph unless it is filled. Filling adds prep steps, so decide whether you want a smooth finish or a visible grain look.' },
    { q: 'Is refinishing worth it for a kitchen I may sell?', a: 'It is a way to refresh a dated kitchen without the cost and disruption of replacing everything. A fresh, neutral finish and updated hardware tend to read well in listings, but ask a local agent how buyers in your price range react.' },
    { q: 'How long should a refinished surface take to harden?', a: 'Dry-to-touch is quick, but full hardness can take days to weeks depending on the coating. Ask for the manufacturer’s cure guidance and be gentle with the surface until then.' },
    { q: 'Is the kitchen off limits for the whole cabinet job?', a: 'Usually not, but the kitchen is often hard to use for a few days. Plan simple meals, move small appliances aside and confirm dust control and ventilation.' },
    { q: 'What if some cabinet doors are warped or peeling?', a: 'Those doors are better replaced than refinished. A mixed job, with new doors and refinished boxes finished to match, is common.' },
  ],
  links: [
    { label: 'Cabinet painting vs. replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A broader look at the trade-offs.' },
    { label: 'Interior painting in Holden', href: '/holden/interior-painting', note: 'Walls and trim around the kitchen.' },
    { label: 'Cabinet refinishing in Shrewsbury', href: '/shrewsbury/cabinet-refinishing', note: 'The neighboring town, with a similar suburban housing mix.' },
    { label: 'How finishes differ', href: '/blog/paint-finishes-textures-guide', note: 'Sheens and textures for cabinets and walls.' },
    { label: 'Get a cabinet estimate', href: '/contact', note: 'Send photos and door counts through the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'holden/commercial-painting',
  title: 'Commercial Painting in Holden, MA | Offices & Retail',
  description:
    'Commercial painting for Holden, MA businesses: shops, offices, medical suites, churches and schools, with after-hours scheduling and low-odor coatings.',
  h1: 'Commercial Painting for Holden Businesses',
  lede:
    'Repaints for small retail, offices, professional suites and institutional buildings in a mostly residential town where most work happens around people.',
  intro: [
    'Holden is a suburb of about 20,000 people with a village center, a mill village in Jefferson and Route 122A running through town. Its commercial buildings are mostly small: storefronts, converted houses used as offices, professional suites, churches, civic buildings and school facilities in the Wachusett Regional district.',
    'That shapes how commercial painting works here. A big-box schedule does not fit. Owners want a repaint that finishes before the next morning, in a space customers or patients use, with as little smell and disruption as possible.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Building Types You Find Around Holden and How They Differ',
      items: [
        { title: 'Storefronts in the village center', text: 'Older masonry or wood-frame buildings with trim details. Prep depends on the facade, and any lead-based paint on pre-1978 trim has to be handled lawfully.' },
        { title: 'Converted houses used as offices', text: 'Residential walls and trim with commercial traffic. They need durable washable finishes where a house would use soft ones.' },
        { title: 'Route 122A roadside units', text: 'Salt spray and traffic grime coat exteriors. Washing and a hard exterior coating matter.' },
        { title: 'Churches and town buildings', text: 'High ceilings and long wall runs that need scaffold or lifts, with schedules around services and meetings.' },
        { title: 'School and daycare spaces', text: 'Low-odor coatings and tight timing around students; work often lands in school breaks.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Scheduling a Repaint While the Business Stays Open',
      intro: 'The quickest way to lose goodwill is to close a space without warning. This order limits the downtime.',
      steps: [
        { title: 'Walk the space at business hours', desc: 'Seeing the traffic, deliveries and quiet periods shows which areas are easiest to take offline.' },
        { title: 'Pick zones, not whole floors', desc: 'Work is broken into sections so customers or staff can still use part of the space.' },
        { title: 'Prep after close', desc: 'Furniture and fixtures are moved and covered after hours, with signs and cones where needed.' },
        { title: 'Paint with ventilation in mind', desc: 'Low-odor, low-VOC coatings and fans reduce smell, which matters for offices and medical suites.' },
        { title: 'Cure before reopening', desc: 'High-touch surfaces like counters, door handles and trim need enough time to dry before the area is used again.' },
        { title: 'Punch list the same week', desc: 'Touch-ups happen quickly so the space looks finished for customers.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Coatings Matched to the Type of Space',
      columns: ['Space', 'Coating approach', 'Why'],
      rows: [
        ['Retail sales floor', 'Washable eggshell walls, semi-gloss trim', 'Handles customer contact and frequent wiping.'],
        ['Office or professional suite', 'Matte or eggshell low-VOC walls', 'Low odor and a soft look under overhead lighting.'],
        ['Restrooms and kitchenettes', 'Satin or semi-gloss mildew-resistant coating', 'Resists moisture and cleaning chemicals.'],
        ['Warehouse or back room', 'Durable commercial primer-finish, floor paint where needed', 'Handles scuffs and impact.'],
        ['Exterior storefront', 'Exterior acrylic over proper prep', 'Withstands weather and salt spray.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Holden Commercial Painting Is Mostly About Timing and Trust',
      paragraphs: [
        'A town of this size has few anonymous businesses. Customers know the dentist, the hardware store, the insurance office. A repaint that leaves a smell, a sign out of place or a front door blocked is noticed and talked about.',
        'That is why the most useful questions are practical: when will the crew arrive, who has keys, where do deliveries go, and what happens if it rains on exterior day. Good commercial work is communication as much as paint.',
        'Landlord and tenant arrangements matter too. In small buildings the owner may handle the exterior and the tenant the interior, so a proposal should be clear about who is paying for what and who signs off.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Commercial and Rental Buildings: The Lead-Safe Rule',
      intro: 'The federal rule is not only about houses. It also covers rentals and childcare or preschool facilities built before 1978.',
      permit: RRP_COM,
    },
    {
      kind: 'checklist',
      heading: 'What a Holden Business Owner Should Have in Writing',
      items: [
        'Working hours, including any night or weekend work and who provides access.',
        'Which areas will be offline each day and how customers will be routed.',
        'The coatings proposed, with notes on odor and drying time.',
        'How pre-1978 surfaces will be handled if the building is older.',
        'Protection plan for inventory, equipment, records and flooring.',
        'Who is responsible for permits or landlord approvals, if any.',
        'How touch-ups are handled after the first week.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Seasonal Timing for Commercial Work in Town',
      items: [
        { title: 'Slow-season interiors', text: 'Interior work fits well when business is slower for some trades. Heat and ventilation need planning.' },
        { title: 'Salt-wash start', text: 'Exterior work begins as surfaces dry. Salt residue from winter should be washed off first.' },
        { title: 'School-break access', text: 'Good exterior weather, but school buildings and vacation periods can open interior windows.' },
        { title: 'Last exterior window', text: 'A last window for exteriors before cold nights, and a good time to finish before the holiday season.' },
      ],
    },
  ],
  faqs: [
    { q: 'Can a Holden business stay open during a repaint?', a: 'Often yes, with work divided into zones and heavy prep done after hours. Tell the painter about busy times, deliveries and any customers sensitive to odors.' },
    { q: 'What kind of paint is best for an office with clients coming in?', a: 'Low-odor, low-VOC wall coatings in a matte or eggshell sheen are common. Trim and door frames get a harder sheen so they wipe clean.' },
    { q: 'Do I need a lead-safe contractor for a commercial building?', a: 'The federal rule covers pre-1978 housing and child-occupied facilities, including rentals. A commercial-only building may fall outside it, but ask the contractor how older paint will be handled regardless.' },
    { q: 'Who should handle painting in a leased storefront, me or the landlord?', a: 'It depends on your lease. Check what it says about alterations and exterior work, and get written approval before the job starts.' },
    { q: 'How do I schedule exterior painting for a place along Route 122A?', a: 'Choose a dry stretch from late spring to early fall, wash off road salt and grime first, and coordinate any parking or signage disruption in advance.' },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'Planning and scheduling in general terms.' },
    { label: 'Exterior painting in Holden', href: '/holden/exterior-painting', note: 'Weather and prep for storefront and building exteriors.' },
    { label: 'Commercial painting in Worcester', href: '/worcester/commercial-painting', note: 'The larger business district next door.' },
    { label: 'Commercial painting in Grafton', href: '/grafton/commercial-painting', note: 'Another central Massachusetts option.' },
    { label: 'Request a commercial estimate', href: '/contact', note: 'Describe the space and your hours on the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const holdenHub: LocalPage = {
  key: 'holden',
  title: 'Painting Services in Holden, MA | Mass Painters Pro',
  description:
    'Painting in Holden, MA: interior, exterior, cabinet refinishing and commercial work for hilltop homes, village-center buildings and Jefferson mill housing.',
  h1: 'Painting in Holden, Massachusetts',
  lede:
    'A guide to what painting involves in Holden, from hill-town weather to the age of the house, with links to each service.',
  intro: [
    'Holden spreads over 36.2 square miles of hills and river valleys, with two ZIP codes, 01520 for Holden and 01522 for Jefferson. It borders Worcester, Paxton, Rutland, Princeton, Sterling and West Boylston. Painting needs vary across that map more than you might expect.',
    'This page is a starting point. It explains what shapes paint jobs in town and sends you to the page for the work you need.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Three Holdens: Center, Jefferson and the Suburban Hills',
      paragraphs: [
        'Holden Center holds the oldest buildings, including an 1836 town hall and the 1789 First Congregational Church, inside a district on the National Register since 1977. Homes nearby include Cape-style houses that are among the oldest in town.',
        'Jefferson has its own ZIP code and its own history as a mill village. The Eagleville Historic District, centered on a dam from around 1850, still includes mill-worker housing.',
        'Most of the rest of town is suburban: houses from the postwar and later decades on wooded lots. That is where most repaints happen, and where siding, shade and ice damage are the repeating themes.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Which Painting Service Fits Your Holden Situation',
      items: [
        { title: 'Rooms that look tired inside', text: 'Walls, ceilings and trim with prep matched to the house’s age. See interior painting.' },
        { title: 'Siding that is chalking or peeling', text: 'Washing, scraping, priming and coating for hill-town exposure. See exterior painting.' },
        { title: 'A kitchen you do not want to rip out', text: 'Doors, frames and drawer fronts refinished. See cabinet refinishing.' },
        { title: 'A shop, office or institutional space', text: 'Scheduling around business hours. See commercial painting.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'How the Town’s Housing Ages Change the Work',
      columns: ['Era or area', 'Typical finish and material', 'Planning note'],
      rows: [
        ['Village-center homes, pre-1900 to early 1900s', 'Wood clapboard, plaster, layered paint', 'Possible lead paint and local review; plan prep time.'],
        ['Jefferson mill housing', 'Wood siding, small rooms and simple trim', 'Many coats of paint and older repairs.'],
        ['Postwar and 1960s to 1970s houses', 'Drywall, aluminum or wood siding, oak or painted cabinets', 'Many were built before 1978, so lead-safe steps may apply.'],
        ['1980s and later homes', 'Vinyl, engineered siding, taller rooms', 'Access and height drive the work more than prep.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Starting a Painting Project in Holden',
      items: [
        'Find out roughly when your house was built, and whether it predates 1978.',
        'Note which sides of the house get sun, wind and shade.',
        'Photograph peeling, stained or cracked areas before asking for estimates.',
        'Decide whether trim, doors, cabinets or the garage are part of the job.',
        'Check the lease or any local rule if the property is in the village center or a rental.',
        'Ask each painter how they will handle prep, not only which paint they use.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Year of Painting Decisions at 860 Feet',
      items: [
        { title: 'Winter planning', text: 'Choose colors, book interior work and line up spring exterior slots.' },
        { title: 'Spring inspection', text: 'Look for winter damage to siding, trim, decks and cabinets.' },
        { title: 'Summer exteriors', text: 'The main window for outdoor painting, with weather days built in.' },
        { title: 'Fall finishing', text: 'Wrap up exterior work before cold nights and start interior projects.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'One Rule for Older Holden Properties: Lead-Safe Work',
      intro: 'It touches every service on this site whenever a building predates 1978.',
      permit: RRP_HUB,
    },
  ],
  faqs: [
    { q: 'What areas of Holden do you paint in?', a: 'Painting requests can come from anywhere in town, including Holden Center, Jefferson and the surrounding neighborhoods. Use the online form to describe the property.' },
    { q: 'Is Holden’s climate harder on paint than towns closer to Boston?', a: 'Holden sits at about 860 feet and has hills and shaded wooded lots, so exposed walls and damp shaded walls both need attention. The details vary by house.' },
    { q: 'Where do I start if I am not sure what my house needs?', a: 'Walk the house and photograph problem spots, then ask for estimates that explain prep. A good estimate describes what happens before paint goes on.' },
    { q: 'Are there rules on paint colors in the Holden Center area?', a: 'The Holden Center district is on the National Register, which does not by itself restrict private owners. Local rules are separate, so ask the town about your specific property.' },
    { q: 'Is it sensible to book inside and outside painting together?', a: 'Often yes. Bundling can reduce setup and make scheduling simpler, though exterior work depends on the weather.' },
  ],
  links: [
    { label: 'Interior painting in Holden', href: '/holden/interior-painting', note: 'Rooms, trim and lead-safe prep.' },
    { label: 'Exterior painting in Holden', href: '/holden/exterior-painting', note: 'Weather, siding and season windows.' },
    { label: 'Cabinet refinishing in Holden', href: '/holden/cabinet-refinishing', note: 'Kitchen doors, frames and finishes.' },
    { label: 'Commercial painting in Holden', href: '/holden/commercial-painting', note: 'Shops, offices and institutions.' },
    { label: 'Painting in Worcester', href: '/worcester', note: 'Next door to the southeast.' },
  ],
};

export const holdenPages: LocalPage[] = [interior, exterior, cabinets, commercial];
