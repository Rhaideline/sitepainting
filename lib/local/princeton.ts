import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * PRINCETON, MA: research notes.
 *
 * Sources actually opened:
 *  - EPA Renovation, Repair and Painting Program page:
 *    epa.gov/lead/renovation-repair-and-painting-program
 *  - Wikipedia: Princeton, Massachusetts (incorporated 1759 out of Rutland; neighbors
 *    Sterling, Leominster, Westminster, Hubbardston, Rutland, Holden; Mount Wachusett
 *    straddles the Princeton/Westminster line; Wachusett Mountain State Reservation,
 *    Wachusett Meadow Wildlife Sanctuary, Redemption Rock)
 *  - Wikipedia: Princeton Center Historic District (National Register 1999, later expanded;
 *    centered at Hubbardston and Mountain Roads; common, town hall, library, First
 *    Congregational Church)
 * Seen only in search summaries: East Princeton Village (houses on Main Street and Leominster
 * Road built by factory owners and for workers), Russell Corner (single-family houses mostly
 * built after 1955 on lots of an acre or more), West Village district.
 * No local historic-district rule was opened, so the only permit box is the EPA one.
 */

const LEAD_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'In 1978 the federal government banned the sale of lead-based paint for use in homes, childcare facilities and preschools.',
    'EPA estimates that about three-quarters of U.S. homes built before 1978 still contain some lead-based paint.',
    'EPA says any renovation, repair or painting project in a pre-1978 home that has lead-based paint can easily create dangerous lead dust.',
    'The RRP Rule applies to paid work on pre-1978 homes and child-occupied buildings, so a painter who sands or scrapes painted surfaces in one needs lead-safe training and certification.',
  ],
};

export const princetonProfile: CityProfile = {
  slug: 'princeton',
  county: 'Worcester County',
  zips: ['01541'],
  areas: ['Princeton Center', 'East Princeton Village', 'West Village', 'Russell Corner', 'Mount Wachusett area'],
  housing:
    'Princeton was incorporated in 1759 out of land that had been part of Rutland, and it is a rural, mostly single-family town of about 3,500 people. The center around the common holds 19th-century buildings, including a Greek Revival church from 1838. East Princeton has houses along Main Street and Leominster Road that factory owners built for themselves and their workers. Around Russell Corner the land is mostly single-family houses on lots of an acre or more, largely built after 1955.',
  ground:
    'The town sits beside Mount Wachusett, which straddles the Princeton and Westminster line. Hilltop and mountain-side houses take wind, driving rain and long freezing winters, and much of the town is wooded with large lots, so many houses stay shaded and damp.',
  landmarks: [
    'Mount Wachusett and Wachusett Mountain State Reservation',
    'Wachusett Mountain Ski Area',
    'Wachusett Meadow Wildlife Sanctuary',
    'Redemption Rock',
    'Princeton Center Historic District (town common, town hall, library, First Congregational Church)',
    'East Princeton Village and West Village historic districts',
  ],
  roads: ['Hubbardston Road', 'Mountain Road', 'Main Street (East Princeton)', 'Leominster Road'],
  permits: [LEAD_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'princeton/interior-painting',
  title: 'Interior Painting in Princeton, MA | Mass Painters Pro',
  description:
    'Interior painting for Princeton, MA homes: 19th-century village houses, factory-era cottages and post-1955 acreage homes. Request a free estimate online.',
  h1: 'Interior Painting for Princeton Homes, Old Village to New Acreage',
  lede:
    'Walls, ceilings and trim in a town where a Greek Revival neighbor and a 1960s ranch can sit on the same road.',
  intro: [
    'Princeton was incorporated in 1759, and the rooms inside its houses show it. Around the common and in East Princeton you find houses that are a century or two old, with plaster that has been patched many times and trim that has collected coat after coat. Out toward Russell Corner the picture changes: mostly single-family houses built after 1955, set on an acre or more, with drywall and flat doors.',
    'Those two groups of houses need different painting. This page walks through what interior painting involves in each, which rooms in a hillside town tend to cause trouble, and what to settle before anyone opens a can. You can ask for a free estimate with the online form whenever you are ready.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Two Kinds of Rooms in One Small Town',
      paragraphs: [
        'In Princeton Center, the National Register district built around the common, the town hall, the library and the First Congregational Church, many houses are 19th-century frames. Interior walls in houses that age are often plaster over lath. Plaster cracks where the house has moved, and the cracks reopen if they are only painted over. A proper job opens the crack, bridges it and primes it before the finish coat.',
        'East Princeton is different again. Houses there were built along Main Street and Leominster Road by factory owners for themselves and for workers, so you get both bigger owner houses and smaller worker houses, with a variety of ceiling heights and trim profiles. No two rooms are quite alike, and that affects how much cutting in and masking a room needs.',
        'Then there are the acreage houses near Russell Corner and out on the hills, mostly built after 1955. They are simpler to paint, but they bring their own issues: tall entry walls, cathedral ceilings in later builds, and large open rooms where lap marks show in raking light from big windows.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before the First Brush: A Princeton Pre-Paint Walkthrough',
      intro: 'Walk the house with these in mind. Anything you find is easier to deal with before painting than after.',
      items: [
        'Look at outside-facing walls and ceilings under the roof after a thaw. Stains and flaking there point to moisture, which paint will not fix.',
        'Check window sills and the lower sash of old windows for peeling paint and softness.',
        'Tap plaster ceilings in older rooms. A hollow sound means plaster that has come away from the lath.',
        'Note rooms that stay cold and shaded, such as north-facing bedrooms, where mildew likes to start.',
        'Decide which trim you want done. In older houses trim often holds the most paint history.',
        'Measure tall walls and stair halls, since scaffolding or tall ladders change how a job is planned.',
        'Move or list fragile items. Hill-town homes often have woodstoves, collections and heavy furniture that need protecting.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Houses: What the EPA Lead Rule Says',
      intro:
        'Most of the village housing in Princeton predates 1978. That does not make painting unsafe, but it changes how the prep must be done by anyone you pay.',
      permit: LEAD_RRP,
    },
    {
      kind: 'steps',
      heading: 'How an Older Princeton Room Gets Painted',
      intro: 'The order matters more than the paint. Here is the sequence for a room with old plaster and wood trim.',
      steps: [
        { title: 'Test and decide', desc: 'In a pre-1978 room, painted surfaces are treated as possibly lead-bearing until tested, and the prep method follows from that.' },
        { title: 'Contain the room', desc: 'Floors and furniture are covered, doors are sealed with plastic where sanding or scraping will happen, and vents are blocked.' },
        { title: 'Repair what is cracked', desc: 'Plaster cracks are opened slightly, filled and bridged. Nail pops in drywall are set and filled. Loose paint is scraped back to a sound edge.' },
        { title: 'Prime where it counts', desc: 'Patches, bare wood and stain spots get a spot primer so they do not flash through the finish coat.' },
        { title: 'Paint ceilings, walls, then trim', desc: 'Working top to bottom keeps drips off finished surfaces. Trim goes last so crisp lines are not touched by roller spatter.' },
        { title: 'Clean up and walk through', desc: 'Plastic comes down carefully, dust is wiped and vacuumed, and you inspect the room in daylight before it is called finished.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices for Princeton Room Types',
      intro: 'The right sheen depends on the room more than on taste. These are general guidelines, not a product recommendation.',
      columns: ['Room', 'Common sheen', 'Why'],
      rows: [
        ['Cold, shaded bedroom on a north wall', 'Eggshell or satin', 'A little sheen wipes clean if mildew spots return; flat can hold marks.'],
        ['Plaster living room in a village house', 'Flat or matte', 'Flat hides surface waves that plaster naturally has, especially in side light.'],
        ['Mudroom and back entry', 'Satin or semi-gloss', 'Boots, wet coats and winter grit hit these walls constantly.'],
        ['Trim, doors and window casing', 'Semi-gloss', 'Hard, cleanable and a clear contrast with the walls.'],
        ['Cathedral-ceiling great room', 'Flat on ceiling, eggshell on walls', 'Flat ceilings hide roller texture; walls get a bit more durability.'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Problems a Mountain-Side Town Puts on Your Walls',
      items: [
        { title: 'Winter moisture on cold walls', text: 'Long freezing stretches mean condensation on exterior walls and window frames. Paint over damp or mildewed surfaces and it fails; the source has to be dealt with first.' },
        { title: 'Wood-stove soot', text: 'Rooms with woodstoves collect soot and film on walls and ceilings near the stove. It needs to be washed and sealed with a stain-blocking primer.' },
        { title: 'Settled doors and out-of-square frames', text: 'Old frames that have moved leave uneven gaps. Caulk and careful cutting in make the difference, and trim may need small repairs first.' },
        { title: 'Tall stair halls', text: 'Open stairwells in both old and newer houses need staging, not a stretched ladder. Plan for it in the estimate.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Choosing Color When the Light Changes with the Hill',
      paragraphs: [
        'Rooms in Princeton often have big windows facing woods or a long view, and the light changes sharply through the day. A color that looks warm at noon can look cold at four in the afternoon in January. Test large swatches on two walls and look at them morning, noon and evening before committing.',
        'In older village houses, many owners prefer colors that sit comfortably with the age of the house. If your house is within a historic district, interior color is generally not what a district regulates, but confirm with the town if you are unsure about exterior work or other changes.',
      ],
    },
  ],
  faqs: [
    { q: 'My Princeton house is from the 1800s. Do I need to worry about lead in the walls?', a: 'Houses built before 1978 may have lead-based paint under later coats. Intact paint is generally less of a concern than sanded or scraped paint, which is why prep method matters. Ask any painter how they handle it.' },
    { q: 'Can interior painting wait until spring, or is winter fine here?', a: 'Interior work does not depend on outdoor temperature the way exterior work does. In winter, keep the house heated and ventilated so paint can dry and cure properly.' },
    { q: 'Why does the paint peel on the cold outside wall of my bedroom?', a: 'Usually moisture is reaching the wall from inside or outside. Painting again without finding the cause often leads to the same peeling, so it is worth addressing insulation or ventilation first.' },
    { q: 'Do plaster walls need different paint than drywall?', a: 'They usually need different prep more than different paint. Plaster often needs crack repair and a proper primer, while drywall mostly needs joint and nail-pop touch-ups.' },
    { q: 'Should I paint trim in a house near the Princeton common differently?', a: 'Older trim often has many layers of paint and softened profiles. Scraping to a sound edge and using a quality primer helps new coats hold and keeps detail from filling in.' },
    { q: 'How do I get an estimate for a Princeton interior job?', a: 'Use the free estimate form on this site. Describe the rooms, ceiling heights and the age of the house so the scope can be understood.' },
  ],
  links: [
    { label: 'Exterior painting for Princeton houses', href: '/princeton/exterior-painting', note: 'If peeling started outside, start here.' },
    { label: 'Cabinet refinishing in Princeton', href: '/princeton/cabinet-refinishing', note: 'Kitchen cabinets often go with a room repaint.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'More on what pre-1978 paint means for you.' },
    { label: 'Interior painting guide for Massachusetts', href: '/blog/complete-guide-interior-painting-massachusetts', note: 'General background on prep and sheen.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Send the form with your room details.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'princeton/exterior-painting',
  title: 'Exterior Painting in Princeton, MA: Wachusett Weather',
  description:
    'Exterior house painting in Princeton, MA. Wind, ice and shade on the Mount Wachusett side of town, plus season windows. Free estimate by online form.',
  h1: 'Exterior Painting Built for the Mount Wachusett Side of Worcester County',
  lede:
    'Siding, trim and doors that face wind, snow load and long shade, from East Princeton Village to the hills near Russell Corner.',
  intro: [
    'Princeton sits beside Mount Wachusett, which straddles the line with Westminster. Houses on the hills here take wind and driving rain, hold snow late into the spring, and in a wooded town with lots of an acre or more, many of them never get much sun on the north side. Paint on a house like that works harder than paint on a house in a flat, open suburb.',
    'Exterior painting here is mostly a prep and timing question. This page covers what weathers a Princeton house, how siding age and type change the job, when the weather lets paint cure, and what to check before you accept an estimate. Use the free estimate form when you want a scope for your own house.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'Princeton’s Painting Calendar, Month by Month',
      intro: 'Exterior paint needs dry surfaces and temperatures it can cure in. A hill town gives you a shorter window than the coast does.',
      items: [
        { title: 'Princeton in late April and May', text: 'Snow and ice have melted but wood may still be damp. Washing and scraping can start; painting should wait for dry stretches.' },
        { title: 'Princeton in June', text: 'Often the best balance of dry days and moderate temperatures. Booking tends to fill early.' },
        { title: 'Princeton in July and August', text: 'Good drying, but sun-baked south walls can flash-dry paint. Painters follow the shade around the house.' },
        { title: 'Princeton, September to mid-October', text: 'Cooler nights and lower humidity suit paint, but cold evenings and morning dew shorten each day’s working time.' },
        { title: 'Princeton, November through March', text: 'Not a painting season outdoors. Use it for planning, color testing and booking interior work.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'What Wind and Freezing Do to a Hilltop House',
      paragraphs: [
        'Wind-driven rain pushes water into joints, behind trim and into the lower edges of clapboards. The water then freezes, expands and lifts paint from the wood. That is why on exposed houses the failure usually starts at corners, window heads and the bottom of siding, not mid-wall.',
        'Shade is the second force. In a heavily wooded lot the north and east walls stay damp, and algae and mildew grow on them. Washing before painting is not optional on those sides; paint over living growth and it simply grows through.',
        'Houses near the common and in East Princeton are often wood clapboard, so they depend on caulk and paint staying intact. Newer houses out on larger lots may carry wood, vinyl or composite siding, which each has its own prep.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types You See Around Princeton and How Each Is Prepped',
      columns: ['Siding', 'Typical trouble', 'Prep'],
      rows: [
        ['Wood clapboard on older houses', 'Peeling at lower edges, failed caulk, soft spots', 'Scrape loose paint, replace rot, prime bare wood, caulk, two coats'],
        ['Wood shingle', 'Mildew in shade, uneven absorption', 'Wash, let dry fully, prime absorbent areas, brush or spray and back-brush'],
        ['T1-11 or plywood panel', 'Delamination at the bottom edge, swelling at seams', 'Seal edges, repair or replace damaged panels, prime'],
        ['Fiber cement or composite', 'Chalking, cracked caulk joints', 'Wash, spot prime, 100% acrylic topcoat'],
        ['Vinyl (when painting is considered)', 'Fading; dark colors can warp it', 'Wash and use only colors recommended for vinyl'],
      ],
    },
    {
      kind: 'steps',
      heading: 'An Exterior Job from Wash to Final Coat',
      steps: [
        { title: 'Inspect with a screwdriver', desc: 'Probing trim, sills and the bottom of siding finds soft wood that sight alone misses.' },
        { title: 'Wash and let dry', desc: 'Dirt, algae and chalk are removed. Shaded sides can need extra drying time before anything is painted.' },
        { title: 'Scrape and sand', desc: 'Loose paint is taken back to a firm edge, with lead-safe containment on older houses.' },
        { title: 'Repair', desc: 'Rotted trim is replaced or patched; nail heads and cracks are filled.' },
        { title: 'Prime bare spots', desc: 'Raw wood and patches get primer, with attention to end grain and lower edges.' },
        { title: 'Caulk joints', desc: 'Trim joints, window heads and corners are sealed with flexible exterior caulk, not on moving siding laps.' },
        { title: 'Apply two coats', desc: 'Topcoat goes on within the temperature and dew-point limits, shade side after sun side.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions Worth Asking Any Exterior Painter in Princeton',
      items: [
        'How will the north, shaded sides be washed and dried before painting?',
        'What happens if rain or cold shortens the day, and how is the schedule adjusted?',
        'How is lead-safe prep handled on a pre-1978 house?',
        'Which spots will be primed and which only spot-painted?',
        'Who decides on rotten trim replacement and how is it priced if found mid-job?',
        'Will you need scaffolding for gables near a steep slope?',
      ],
    },
    {
      kind: 'cards',
      heading: 'Details on Hill-Town Lots That Change a Quote',
      items: [
        { title: 'Steep or uneven ground', text: 'Houses set into a hillside can have walls that are tall on one side. That means staging or longer ladders and extra safety time.' },
        { title: 'Trees touching the siding', text: 'Branches hold moisture against the wall and scrape paint. Trimming back before painting protects the result.' },
        { title: 'Long gravel drives', text: 'Protecting vehicles and cars from overspray and managing drop cloths on gravel takes planning.' },
      ],
    },
  ],
  faqs: [
    { q: 'When is the best time to paint a house exterior in Princeton?', a: 'Typically late spring through early fall, when surfaces are dry and nights are not too cold. Hill-town weather can change quickly, so schedules need some flexibility.' },
    { q: 'How often should a Princeton house be repainted?', a: 'It depends on exposure, siding and prior prep. Wind-exposed or heavily shaded walls may need attention sooner than sheltered ones, so inspect each side separately.' },
    { q: 'Do I need to cut trees back before exterior painting?', a: 'Branches touching the house hold moisture and can scuff fresh paint. Clearing them helps both drying and the finished result.' },
    { q: 'Is green growth on my north wall just dirt?', a: 'Often it is algae or mildew, which needs washing with the right cleaner and full drying before painting, otherwise it returns.' },
    { q: 'My house is in the Princeton Center historic district. Does that change anything?', a: 'Check with the town about any review that applies to exterior changes before choosing colors or materials. This page does not state a local rule because none was verified.' },
    { q: 'Can the same crew handle trim repair and painting?', a: 'Minor trim repair is commonly part of exterior prep. Larger carpentry is separate work, so ask what the estimate includes.' },
  ],
  links: [
    { label: 'Interior painting in Princeton', href: '/princeton/interior-painting', note: 'Schedule inside work for the cold months.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'How paint types handle freeze-thaw.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'Why older exteriors need careful prep.' },
    { label: 'Painting in Worcester', href: '/worcester', note: 'Our wider Worcester County coverage.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Include siding type and house age.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'princeton/cabinet-refinishing',
  title: 'Cabinet Refinishing in Princeton, MA Kitchens',
  description:
    'Cabinet refinishing for Princeton, MA kitchens: farmhouse, factory-era and 1960s ranch layouts. Refinish versus replace, finishes and a free estimate form.',
  h1: 'Kitchen Cabinet Refinishing for Princeton Houses',
  lede:
    'A look at refinishing versus replacing cabinets in village houses, worker cottages and the acreage homes built after 1955.',
  intro: [
    'Kitchens in Princeton run from the small, many-times-altered rooms of 19th-century houses near the common to the larger kitchens of ranches and colonials built after 1955 on big lots. In a town where houses are held for decades, owners often ask the same question: is it worth refinishing what is already here?',
    'This page covers when refinishing makes sense, what the process involves, what goes wrong in kitchens in cold, wood-heated houses, and how to judge whether your boxes are worth keeping. Request a free estimate with the online form when you want your own kitchen assessed.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Princeton Kitchen Decision Table',
      intro: 'Which makes sense depends mostly on what is behind the doors.',
      columns: ['Situation', 'Refinish', 'Replace'],
      rows: [
        ['Solid wood boxes, sound doors, layout works', 'Strong candidate; keeps good material', 'Usually not needed'],
        ['Layout is cramped from earlier alterations', 'Does not change layout', 'Better chance to rework the room'],
        ['Water-swollen particleboard under the sink', 'Repair first, or replace those boxes', 'Often cleaner for damaged runs'],
        ['Dated finish only, 1960s to 1990s oak or birch', 'Good fit; new color and hardware change the look', 'Rarely needed for looks alone'],
        ['Planning a major remodel with new appliances', 'May still work around standard sizes', 'Common when moving walls or plumbing'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Kitchens by Era in Princeton Houses',
      paragraphs: [
        'In the 19th-century houses around Princeton Center and East Princeton, the kitchen is often an addition or a repurposed room. Cabinets there may be a mix of old built-ins and later boxes, which means finishes and wood types vary from one run to the next. Refinishing can unify them, but each piece needs its own assessment.',
        'Houses built after 1955 near Russell Corner and on the larger lots tend to have more consistent cabinets: factory-made wood or plywood boxes, often in oak or birch with a heavy grain. Grain shows through paint, so if you want a smooth painted look, the process includes grain filling, which takes time and should be part of the quote.',
        'Cold-weather kitchens add a twist: in houses heated partly by wood, cabinets on exterior walls can sit against cold surfaces and take on moisture. That is worth checking before any finish goes on.',
      ],
    },
    {
      kind: 'steps',
      heading: 'What Cabinet Refinishing Involves, Door by Door',
      steps: [
        { title: 'Assess and label', desc: 'Doors and drawer fronts are numbered so they go back where they came from; hinges and pulls are removed.' },
        { title: 'Degrease', desc: 'Kitchen grease and wax residue are removed completely, or the new finish will not bond.' },
        { title: 'Repair and fill', desc: 'Dents, old hardware holes and open grain are filled and sanded smooth.' },
        { title: 'Prime with a bonding primer', desc: 'A primer made for slick or stained wood goes on, then is sanded lightly.' },
        { title: 'Apply the finish in thin coats', desc: 'Thin, sprayed or finely rolled coats cure harder than a thick one and avoid drips.' },
        { title: 'Cure and reinstall', desc: 'The finish needs time to harden before doors are rehung and hardware goes back on.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Sanding Old Cabinet Paint Safely',
      paragraphs: [
        'Cabinets in a house built before 1978 may carry old lead-based paint under newer coats. Degreasing and bonding primer can often avoid heavy sanding, and when sanding is needed it should be done with containment and dust control.',
        'Ask any refinisher how they treat older finishes and where the doors will be worked. The interior page explains the federal rule for paid work on older homes.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Common Kitchen Problems in Cold-Climate Houses',
      items: [
        { title: 'Sticky or yellowed finish near the stove', text: 'Cooking residue and heat break down old finishes. These areas need extra degreasing and a hardy topcoat.' },
        { title: 'Swollen toe-kicks and sink bases', text: 'Water or damp slab edges swell particleboard. If it is soft, paint will not hide it; repair or replace.' },
        { title: 'Doors twisted by dry winters', text: 'Winter dryness and summer humidity move wood. Minor warp can be adjusted at the hinge; severe warp calls for new doors.' },
        { title: 'Mismatched runs', text: 'Houses with add-on kitchens may combine old and new cabinets. A single color unifies them, but wood types need different prep.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Commit to Refinishing Your Princeton Cabinets',
      items: [
        'Press on the bottom of the sink base. Soft or crumbly means replace.',
        'Open each door and drawer and check hinges, slides and boxes.',
        'Decide whether you want to change hardware; new holes mean fills.',
        'Think about countertops. Replacing them later can damage a fresh finish.',
        'Ask how drawers and doors will be finished on the back as well as the front.',
        'Ask how long the kitchen will be unusable and where the doors will cure.',
      ],
    },
  ],
  faqs: [
    { q: 'Are my Princeton farmhouse cabinets worth refinishing?', a: 'If the boxes are solid wood and structurally sound, usually yes. Old built-ins can be worth keeping, but each piece should be checked for repair needs.' },
    { q: 'If I paint my oak kitchen cabinets, will the grain still show through?', a: 'Yes, unless grain filler is used before the finish. Some people like the texture; others want a smooth look, which takes extra prep.' },
    { q: 'How long should a refinished Princeton kitchen last before touch-ups?', a: 'It depends on the prep, the finish and how the kitchen is used. Careful degreasing and a durable topcoat matter most.' },
    { q: 'Can I stay in the house while cabinets are refinished?', a: 'Often yes, though the kitchen is limited during the work. Ask where doors will be sprayed and cured to reduce dust and odor in living areas.' },
    { q: 'Is it cheaper to refinish than to replace cabinets?', a: 'Generally refinishing involves less material and demolition than replacing, but the answer depends on the condition of your boxes and your plans for the room.' },
    { q: 'Can cabinets in a woodstove-heated kitchen be refinished?', a: 'Yes, but check for soot and moisture first, since both can stop a new finish from bonding.' },
  ],
  links: [
    { label: 'Interior painting in Princeton', href: '/princeton/interior-painting', note: 'Repaint kitchen walls to go with new cabinet color.' },
    { label: 'Cabinet painting versus replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A broader guide to the decision.' },
    { label: 'Paint finishes and textures guide', href: '/blog/paint-finishes-textures-guide', note: 'Understand sheen options for cabinets.' },
    { label: 'Princeton painting overview', href: '/princeton', note: 'All our Princeton services in one place.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Tell us about your kitchen layout and cabinet material.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'princeton/commercial-painting',
  title: 'Commercial Painting in Princeton, MA | Occupied Spaces',
  description:
    'Commercial painting in Princeton, MA: village-center shops, inns, churches and ski-season businesses. Scheduling around occupancy. Free estimate by form.',
  h1: 'Commercial Painting for Princeton Businesses and Public Buildings',
  lede:
    'Work planned around the school calendar, the ski season and the hours your doors are open.',
  intro: [
    'Princeton is a small town of roughly 3,500 people, so its commercial buildings are few and varied: buildings around the common in Princeton Center, small businesses along the roads into East Princeton, and the visitor traffic that comes with Wachusett Mountain Ski Area and the state reservation. A building here has to look right to neighbors who know it well, and it has to stay open.',
    'Commercial painting in a town like this is about sequencing. This page covers building types you find here, how work is scheduled around occupancy and seasons, what to settle in a scope of work, and what to ask before you hire. Use the free estimate form to describe your building.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Building Types You Find in a Town This Size',
      paragraphs: [
        'Around the Princeton common sits a group of civic and institutional buildings: the town hall, the public library and the First Congregational Church, a Greek Revival building from 1838. Civic and church buildings have their own decision-makers, and committees often need to approve colors and schedules, so a good scope accounts for that lead time.',
        'Private commercial space is mostly small: converted houses used as offices, a handful of shops and service businesses, and lodging and food businesses that serve visitors to the mountain. Converted houses are painted like houses, with the added need to protect equipment and keep customer entrances usable.',
        'Wachusett Mountain Ski Area draws winter traffic, and the state reservation draws visitors in warmer months. Businesses connected to that traffic usually want work done in the quiet shoulder seasons, not at the peak.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Commercial Job Around Princeton’s Calendar',
      items: [
        { title: 'Mud season at the common', text: 'Mud season limits parking and access. Interior work is the better fit while exterior surfaces dry out.' },
        { title: 'Before summer visitors arrive', text: 'A good window for exterior repainting of storefronts and signs before leaf-peeping and summer visitors.' },
        { title: 'Early autumn window', text: 'Last reliable exterior weeks before cold nights; plan ahead and book early.' },
        { title: 'Pre-ski-season refresh', text: 'Interior refresh for lodging and hospitality before winter guests arrive.' },
        { title: 'Ski-season months', text: 'Interior only. Off-hours painting works for businesses that stay open through ski season.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Running a Paint Job in a Building That Stays Open',
      steps: [
        { title: 'Walk the space with the manager', desc: 'Identify busy hours, delivery times, noise limits and areas that cannot be shut down.' },
        { title: 'Divide into zones', desc: 'Painting is staged area by area so customers or staff always have a clean path to the entrance.' },
        { title: 'Choose low-odor products', desc: 'Where people stay in the building, low-VOC coatings reduce smell and lingering fumes.' },
        { title: 'Work off-hours where needed', desc: 'Evenings or early mornings suit retail and office spaces; guest spaces are coordinated around occupancy.' },
        { title: 'Protect fixtures and flooring', desc: 'Counters, displays, equipment and floors are covered and moved back after each zone.' },
        { title: 'Sign-off walk-through', desc: 'A final inspection against the scope, with touch-ups before the next area opens.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Surprises in Older Commercial Buildings',
      items: [
        { title: 'Pre-1978 paint layers', text: 'Older buildings can hold lead-based paint, and a childcare or school use changes the rules. Confirm the building’s history before sanding.' },
        { title: 'Converted houses', text: 'Offices in former houses have house-type trim and plaster, which need house-type prep.' },
        { title: 'Tall ceilings in halls', text: 'Meeting rooms and sanctuaries can need staging that adds days to the schedule.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Coating Fits Which Princeton Storefront Surface',
      columns: ['Surface', 'Typical coating approach', 'What to watch'],
      rows: [
        ['Storefront clapboard or shingle', 'Exterior acrylic over primer', 'Washing and drying before painting; shade-side mildew.'],
        ['Metal doors and railings', 'Rust-inhibiting primer and enamel', 'Remove rust fully, or it bleeds back through.'],
        ['Interior drywall in offices', 'Low-odor acrylic, eggshell', 'Scuff resistance in hallways.'],
        ['Kitchens and restrooms', 'Semi-gloss, washable coatings', 'Humidity and cleaning chemicals.'],
        ['Church or hall plaster', 'Flat or matte finish after crack repair', 'Scaffolding for high ceilings.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Contract Items to Settle Before Princeton Crews Start',
      items: [
        'The exact areas and surfaces in scope, listed room by room or elevation by elevation.',
        'Working hours and any days when work stops, such as events or inspections.',
        'How customers, staff and deliveries will move around the work.',
        'Who approves color and who signs off on completed areas.',
        'How lead-safe procedures apply if the building predates 1978.',
        'What happens if weather delays exterior work.',
      ],
    },
  ],
  faqs: [
    { q: 'Can a Princeton business stay open during repainting?', a: 'Often yes. Work is typically planned in zones and off-hours so there is always a usable entrance and a path for customers or staff.' },
    { q: 'When should a ski-season business schedule interior painting?', a: 'The shoulder seasons, spring and late fall, usually leave the most room, since winter and summer visitor traffic is higher.' },
    { q: 'Does a church or town building need approval before repainting?', a: 'Committees or boards often need to approve color and timing for public and institutional buildings. Build that lead time into the schedule.' },
    { q: 'What paint is appropriate for a small restaurant or lodging space?', a: 'Washable, low-odor coatings suit kitchens and guest areas. A painter should explain the finish for each room rather than use one product everywhere.' },
    { q: 'What should I line up when comparing two commercial painting bids in Princeton?', a: 'Compare scope, not just the total: surfaces covered, prep, number of coats, working hours and how occupancy is handled.' },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'Planning and scope ideas for business owners.' },
    { label: 'Exterior painting in Princeton', href: '/princeton/exterior-painting', note: 'Weather and prep notes for storefront exteriors.' },
    { label: 'Interior painting in Princeton', href: '/princeton/interior-painting', note: 'Interior prep detail, useful for older buildings.' },
    { label: 'Commercial painting in nearby Worcester', href: '/worcester/commercial-painting', note: 'Larger commercial buildings nearby.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Describe your building and hours.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'princeton',
  title: 'Painting Contractor in Princeton, MA | Mass Painters Pro',
  description:
    'Painting in Princeton, MA: interior, exterior, cabinets and commercial, with notes on local housing and Wachusett weather. Free estimate form.',
  h1: 'Painting in Princeton, Massachusetts',
  lede:
    'A town guide to painting your house or business in Princeton, with links to each service.',
  intro: [
    'Princeton is a Worcester County town of about 3,500 people, incorporated in 1759 and set beside Mount Wachusett. The town has a historic center around the common, former factory housing in East Princeton, and acreage homes built after 1955 around places like Russell Corner. That spread of ages and settings is why painting here is not one-size-fits-all.',
    'Mass Painters Pro serves Massachusetts and offers four services: interior painting, exterior painting, cabinet refinishing and commercial painting. You request a free estimate through the online form on the site. Below is what is specific to Princeton, then links to each service page.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A Quick Map of Princeton by Housing Age',
      paragraphs: [
        'Princeton Center is a National Register historic district built around the town common, with the town hall, public library and First Congregational Church. Houses near it are largely 19th century. East Princeton Village has houses on Main Street and Leominster Road that factory owners built for themselves and their workers. West Village began as a rural area that grew a village center around a road junction.',
        'Elsewhere the town is rural and wooded. Around Russell Corner, the single-family houses are mostly from after 1955 on lots of an acre or more. Those lots mean long driveways, trees close to the house and plenty of shade.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Painting Services, Each Seen Through a Princeton Lens',
      items: [
        { title: 'Plaster, mudrooms and village trim', text: 'Plaster repair in older village houses, mudrooms and cold rooms in hill-town homes. See the interior page for lead-safe prep notes.' },
        { title: 'Siding, trim and wind', text: 'Wind and shade on the Wachusett side of town, short painting seasons and wood siding prep. See the exterior page.' },
        { title: 'Princeton kitchens', text: 'Refinish or replace for farmhouse, factory-era and post-1955 kitchens. See the cabinet page.' },
        { title: 'Business and civic buildings', text: 'Small-town buildings, civic spaces and visitor-driven businesses scheduled around open hours. See the commercial page.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'How the Year Shapes Painting in a Mountain Town',
      items: [
        { title: 'Winter, with the paint kept indoors', text: 'Long freezing stretches push work indoors: rooms, trim and cabinets.' },
        { title: 'Spring mud', text: 'Mud, melting snow and damp wood. Good for planning and estimates, slow for outdoor painting.' },
        { title: 'Short summer', text: 'The main exterior season, best on dry days and with shade-aware sequencing.' },
        { title: 'Autumn dry spell', text: 'Cool, dry weeks suit exterior paint until nights turn cold.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Princeton Property Calls for Which Kind of Painting Attention',
      intro: 'A rough guide to where each part of town usually puts its effort. Your own house may differ.',
      columns: ['Part of town', 'Typical buildings', 'Where painting effort goes'],
      rows: [
        ['Princeton Center', 'Common-side civic buildings and 19th-century houses', 'Plaster and trim repair inside, careful scraping and caulking outside, color choices that suit the setting'],
        ['East Princeton Village', 'Houses built along Main Street and Leominster Road for factory owners and workers', 'Older clapboard and varied trim; moisture checks before repainting'],
        ['West Village', 'A rural area with a small village center at a road junction', 'Mixed ages; exterior exposure and shade management'],
        ['Russell Corner and surrounding lots', 'Mostly single-family houses built after 1955 on an acre or more', 'Drywall interiors, tall walls and trees near siding, cabinet updates'],
        ['Mountain-side roads', 'Houses close to Mount Wachusett', 'Wind and driving rain exposure, shorter outdoor painting seasons'],
      ],
    },
    {
      kind: 'prose',
      heading: 'What Wachusett Weather Means for Every Service',
      paragraphs: [
        'Mount Wachusett straddles the Princeton and Westminster line, and living beside it means weather that arrives early and leaves late. Paint cures best on dry days with moderate temperatures, so outdoor jobs cluster into a few good months, while interior painting and cabinet work can run in any season.',
        'That is why many owners split a project: exterior in summer or early fall, and rooms or kitchens when snow keeps ladders in the garage. Ask for the sequence in writing so each piece happens in its best window.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Starting a Princeton Painting Project: What to Gather',
      items: [
        'Approximate year the house was built, since it decides lead-safe prep.',
        'Photos of problem areas: peeling, stains, cracks or water marks.',
        'Which sides of the house sit in shade for most of the day.',
        'Whether your property is inside one of the town’s historic districts; confirm any review rules with the town.',
        'Rooms, surfaces and cabinets to include, with rough measurements if you have them.',
        'Your preferred timing, including any dates to avoid.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From Estimate Form to Finished Walls',
      steps: [
        { title: 'Send the estimate form', desc: 'Describe the property, services and timing on the site’s online form.' },
        { title: 'Review the scope', desc: 'Check that surfaces, prep, coats and exclusions are written down clearly.' },
        { title: 'Pick colors and schedule', desc: 'Test colors in your own light and choose a season suited to the work.' },
        { title: 'Work and walkthrough', desc: 'Prep, painting and a final inspection with a list of any touch-ups.' },
      ],
    },
  ],
  faqs: [
    { q: 'What makes painting in Princeton different from painting in Worcester?', a: 'Princeton is more rural and hilly, with wooded lots and houses exposed to wind, so shade, moisture and shorter painting seasons matter more than in a dense city.' },
    { q: 'Are there historic district rules for painting my Princeton house?', a: 'Princeton has historic districts, including Princeton Center. Contact the town to ask whether any review applies to exterior changes on your property.' },
    { q: 'Where should I begin on an old Princeton house that needs several kinds of painting?', a: 'Usually exterior moisture and peeling come first, then interior repairs. An estimate can help sort the order.' },
    { q: 'Does Mass Painters Pro serve towns around Princeton?', a: 'The company serves Massachusetts, including nearby Worcester County towns. See the linked city pages for neighbors.' },
    { q: 'How do I request an estimate for a Princeton property?', a: 'Use the free estimate form on the contact page and describe your project. The site works through the form and chat.' },
  ],
  links: [
    { label: 'Interior painting in Princeton', href: '/princeton/interior-painting', note: 'Plaster, trim and lead-safe prep.' },
    { label: 'Exterior painting in Princeton', href: '/princeton/exterior-painting', note: 'Wind, shade and season windows.' },
    { label: 'Cabinet refinishing in Princeton', href: '/princeton/cabinet-refinishing', note: 'Refinish versus replace.' },
    { label: 'Commercial painting in Princeton', href: '/princeton/commercial-painting', note: 'Occupied-space scheduling.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Online form.' },
  ],
};

export const princetonPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const princetonHub: LocalPage = hub;
