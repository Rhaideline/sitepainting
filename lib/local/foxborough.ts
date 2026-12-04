import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * FOXBOROUGH, MA.
 *
 * Sources opened: EPA Renovation, Repair and Painting program page
 * (epa.gov/lead/renovation-repair-and-painting-program). Town pages for the
 * historic district and the state lead page returned 403 and were not read, so
 * no local-district or state-law claim is made here. Town history (straw works,
 * outlying villages, Baker Street district) comes from search-result summaries
 * of the Massachusetts Historical Commission town report and marker database.
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — RRP program',
  rules: [
    'Anyone paid to do work that disturbs painted surfaces in housing or child-occupied facilities built before 1978 must be certified in lead-safe work practices; the EPA page says this includes every firm, even a sole proprietor.',
    'Firms must be certified, and the people doing the work must be trained, either as certified renovators or on the job by one.',
    'Homeowners working on their own homes are generally exempt, but the rule does reach landlords, renters, childcare operators and people who renovate homes to sell.',
    'The EPA page lists Massachusetts among the states authorized to run their own program, so a homeowner should also ask the contractor about the state requirements.',
  ],
};

const EPA_INTERIOR: PermitFact = {
  ...EPA_RRP,
  rules: [
    'For indoor work, the EPA page says a paid renovator in a pre-1978 home must hold certification in lead-safe practices, and that covers one-person firms too.',
    'Staff on the job must be trained, either as certified renovators or by one on site.',
    'Owners painting their own place are generally outside the rule; landlords, tenants hiring out work and house flippers are not.',
  ],
};

const EPA_EXTERIOR: PermitFact = {
  ...EPA_RRP,
  rules: [
    'Scraping or sanding outside paint on housing built before 1978 falls under the EPA program when someone is paid to do it.',
    'The EPA page asks for certified firms with trained workers, with no exception for the smallest outfits.',
    'Massachusetts runs its own authorized version of the program, so a Foxborough owner can ask a painter how the state side is handled.',
  ],
};

const EPA_HUB: PermitFact = {
  ...EPA_RRP,
  rules: [
    'EPA expects firms that disturb paint in pre-1978 homes and child-occupied buildings to be certified.',
    'Ask any painter for proof of that certification before a pre-1978 job starts.',
  ],
};

export const foxboroughProfile: CityProfile = {
  slug: 'foxborough',
  county: 'Norfolk County',
  zips: ['02035'],
  areas: ['Foxborough Common and the town center', 'Baker Street', 'South Foxborough', 'West Foxborough', 'Foxvale', 'Gillette Stadium and Patriot Place area'],
  housing:
    'Foxborough grew around a town center and a set of outlying villages, and for a long stretch its economy ran on straw: the Union Straw Works, begun in 1853, grew into one of the largest straw manufacturers anywhere and put thousands to work in factories and at home. That history left a core of Victorian-era houses near the center, with later colonials, capes, ranches and newer subdivisions spread outward along the main roads.',
  ground:
    'Foxborough sits inland in Norfolk County, away from salt air. The exposure that matters for paint is humidity from wooded lots and ponds, shade under mature trees, and hard freeze-thaw winters.',
  landmarks: ['Gillette Stadium and Patriot Place', 'Foxborough Common', 'Boyden Library', 'Memorial Hall', 'Foxborough State Forest', 'Neponset Reservoir', 'Foxboro commuter rail station'],
  roads: ['Route 1', 'Route 140', 'Route 106', 'Interstate 95', 'Interstate 495'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'foxborough/interior-painting',
  title: 'Interior Painting in Foxborough, MA: Rooms & Trim',
  description:
    'Interior painting for Foxborough, MA homes, from Victorian-era houses near the Common to newer subdivisions: prep, trim, lead-safe habits and what to ask.',
  h1: 'Interior Painting for Foxborough Homes',
  lede:
    'Walls, ceilings and trim painted with the age of your Foxborough house in mind, whether it stands near the Common or in a newer neighborhood.',
  intro: [
    'Foxborough is not one kind of house. The town grew from a center and a ring of outlying villages, and for decades its factories made straw hats and bonnets. That left older houses near the middle of town with tall ceilings, narrow staircases, layered trim and plaster that has been patched and repainted many times. Further out, the colonials, capes and ranches that came later have drywall, hollow-core doors and builder-grade trim.',
    'The same paint behaves very differently on those two kinds of wall. This page walks through what interior painting in Foxborough actually involves room by room, what an older house changes about the prep, and what to have settled before anyone opens a can.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Plaster Near the Common, Drywall Everywhere Else',
      paragraphs: [
        'A house built in the Victorian era around the town center usually has plaster over lath. Plaster develops hairline cracks as the frame moves with the seasons, and after a century of repainting it can have a thick, uneven paint film. The work there is mostly patience: scraping loose areas, cutting out failed patches, skim-coating where the surface has gone wavy and priming the repairs so they do not flash through the finish coat.',
        'Drywall in a newer Foxborough home is a different job. Nail pops, taped seams that show in raking light and old touch-up patches with a different sheen are the usual complaints. Good prep means sanding, spot-priming the compound and checking the wall with a work light held flat to the surface before the first coat goes on.',
        'Whichever you have, the goal is the same: a wall that looks even in the morning sun through a south window and again under lamps at night.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Walk-Through List Before You Pick Colors',
      intro: 'Ten minutes with a flashlight and this list makes any estimate more accurate.',
      items: [
        'Note every ceiling stain and decide whether the leak that caused it has been fixed.',
        'Look for cracks above door frames and at window corners, which tend to return if they are only filled.',
        'Check closets, hallways and stairwells, which owners forget to mention and which are often counted as separate work.',
        'Tap glossy trim and cabinets to see whether the old finish is oil-based; it changes the primer choice.',
        'Find out whether the house was built before 1978.',
        'Decide which rooms will be empty, which will be furnished and which furniture can move to the garage.',
        'Pick the sheen for each room, not just the color; kitchens and baths want something that wipes clean.',
        'Mention pets, a home office or a nursery so the schedule and ventilation fit your household.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Foxborough Houses and Lead-Safe Prep',
      intro:
        'If your house predates 1978, scraping and sanding old paint is regulated work for a paid contractor. This is the federal rule, taken from the EPA page.',
      permit: EPA_INTERIOR,
    },
    {
      kind: 'cards',
      heading: 'Trouble Spots in Foxborough Houses',
      intro: 'Patterns that come up again and again in New England homes of these types.',
      items: [
        {
          title: 'Stairwell walls in two-story colonials',
          text: 'The tall wall beside the stairs needs a ladder or scaffold plank, which is why it is often skipped in a cheap bid. Ask that it be named in the scope.',
        },
        {
          title: 'Window sills that swell shut',
          text: 'Old paint builds up on sashes and sills until they stick. Cleaning, scraping and sanding the sill before painting matters more than the paint itself.',
        },
        {
          title: 'Basement and mudroom walls',
          text: 'Damp seasons show up on lower walls. Paint over a damp surface peels, so the moisture source gets dealt with first and masonry-appropriate primer is used.',
        },
        {
          title: 'Ceilings with nicotine or smoke staining',
          text: 'Bleed-through returns through plain paint. A stain-blocking primer coat is what keeps it from coming back as a yellow shadow.',
        },
        {
          title: 'Open plans with several colors meeting',
          text: 'Where kitchen, dining and living areas run together, deciding where one color stops is a design call that should be marked with tape before work begins.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'How an Interior Job Moves Through a House',
      steps: [
        {
          title: 'Furniture, floors and fixtures protected',
          desc: 'Rooms are cleared or covered, floors get protective paper or drop cloths, and outlet plates and hardware come off and are kept together.',
        },
        {
          title: 'Surfaces washed and repaired',
          desc: 'Grease, dust and soap film come off first. Holes, cracks and dings are filled, then sanded smooth once they cure.',
        },
        {
          title: 'Primer where it earns its place',
          desc: 'Bare patches, stains, glossy trim and color changes get a primer; walls in good shape often do not need one across the board.',
        },
        {
          title: 'Ceilings, then walls, then trim',
          desc: 'Painting from the top down keeps drips off finished work. Trim is last so crisp lines are not scuffed.',
        },
        {
          title: 'Walk-through with a light',
          desc: 'Touch-ups are marked and done while the room is still covered, and the space is put back together.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen Choices by Room',
      intro: 'A general guide; manufacturers differ in how glossy each label really is.',
      columns: ['Room', 'Common sheen', 'Why', 'Watch for'],
      rows: [
        ['Ceilings', 'Flat', 'Hides roller marks and surface flaws', 'Bathrooms may want a moisture-resistant formula'],
        ['Living and bedrooms', 'Eggshell or matte', 'Soft look, easy touch-ups', 'Scuffs show more on matte near doorways'],
        ['Kitchens and baths', 'Satin or semi-gloss', 'Wipes clean after steam and splatter', 'Gloss highlights wall flaws, so prep matters'],
        ['Trim and doors', 'Semi-gloss', 'Tough surface for hands and vacuum', 'Needs proper adhesion on old glossy finish'],
      ],
    },
  ],
  faqs: [
    {
      q: 'Does an older Foxborough house need different prep than a newer one?',
      a: 'Usually yes. Older plaster walls and layered trim need more scraping, patching and priming, and a pre-1978 house brings lead-safe rules into the picture. A newer drywall house mostly needs sanding, spot-priming and good seam work.',
    },
    {
      q: 'Is my Foxborough house likely to have lead paint?',
      a: 'Homes built before 1978 may. You cannot tell by looking, and the layers under a modern coat are the concern. Ask any painter how they handle pre-1978 work, and consider a test kit or a certified test if you want certainty.',
    },
    {
      q: 'Should I repaint before putting my house on the market in Foxborough?',
      a: 'Fresh neutral walls and clean trim photograph well and remove easy objections, but whether it pays off depends on the house. A painter or a local real estate agent can tell you which rooms matter most for your situation.',
    },
    {
      q: 'Can you paint around kids or pets at home?',
      a: 'Usually, with planning. Work room by room, keep ventilation going, and choose low-odor formulas where possible. Tell the painter about nurseries, allergies or animals so the schedule can accommodate them.',
    },
    {
      q: 'How do I choose colors that work in a Foxborough colonial with small rooms?',
      a: 'Light-reflecting colors open small rooms, but undertones shift with window direction. Test large samples on two walls and look at them morning, afternoon and evening before committing.',
    },
    {
      q: 'How long should fresh interior paint cure before I hang things?',
      a: 'Paint can feel dry within hours but keeps hardening for days or weeks. Wait before scrubbing walls, stacking furniture against them or hanging heavy frames on trim, and follow the label.',
    },
  ],
  links: [
    { label: 'Foxborough exterior painting', href: '/foxborough/exterior-painting', note: 'The outside of the same house, where weather sets the schedule.' },
    { label: 'Cabinet refinishing in Foxborough', href: '/foxborough/cabinet-refinishing', note: 'A natural add-on when the kitchen walls are being repainted.' },
    { label: 'Lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'Background on what older paint layers can mean.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Use the online form to describe your rooms.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'foxborough/exterior-painting',
  title: 'Exterior House Painting in Foxborough, MA',
  description:
    'Exterior painting in Foxborough, MA: humidity under tree cover, freeze-thaw cycles, wood and vinyl siding, prep and the best months to paint outside.',
  h1: 'Exterior Painting in Foxborough, Massachusetts',
  lede:
    'Siding, trim, doors and porches painted for an inland New England climate: damp wooded lots, shaded north walls and a hard winter.',
  intro: [
    'Foxborough is inland, so the enemy of your exterior paint is not ocean salt. It is moisture that lingers. Many lots here sit among mature trees, near ponds, wetlands or state forest land, and the shade keeps north and east walls damp long after a rain. Add a winter of freezing and thawing and paint on wood has plenty to fight.',
    'This page covers how those conditions affect the outside of a Foxborough house, what the prep stage involves, which months make sense, and what to ask before a crew puts up ladders.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'The Foxborough Painting Calendar',
      intro: 'Exterior coatings have temperature and dryness limits printed on the label; these are general guides.',
      items: [
        { title: 'Once the walls dry in spring', text: 'Ground and walls are drying out. Good for washing, scraping and repairs, and painting once nights stay above the label minimum.' },
        { title: 'June', text: 'Often the best balance of long days and moderate temperatures, though humid spells can still slow drying.' },
        { title: 'High summer on sun-baked walls', text: 'Hot walls in direct sun can make paint dry too fast. Crews often follow the shade around the house.' },
        { title: 'The cool, dry weeks of early autumn', text: 'Cooler, drier air and long working days. Plan to finish before dew and cold nights return.' },
        { title: 'Deep winter, ladders down', text: 'Outside painting is generally off the table. This is the season for booking, color choices and interior work.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Shaded Lots Fail First',
      paragraphs: [
        'Walk around a Foxborough house and compare the south wall to the north. The south side takes UV and heat; the north side takes moisture. Mildew grows in shade, paint on trim stays soft, and caulk joints open and close with each freeze. If one wall is peeling well ahead of the others, shade and drainage are usually the reason, not the paint brand.',
        'Trees matter in a second way. Branches that brush siding trap water and scratch the finish. Gutters filled with leaves overflow down the wall. Trimming limbs back and clearing gutters before painting protects the new coat.',
        'Cleaning comes first, always. Mildew needs to be killed and rinsed, not painted over, because it grows back through the film.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Common to Foxborough Houses',
      intro: 'Different surfaces call for different prep and different coatings.',
      columns: ['Siding', 'Typical prep', 'Paint note', 'Watch for'],
      rows: [
        ['Wood clapboard', 'Scrape, sand, spot-prime, caulk', 'Acrylic latex over a good primer', 'Soft or rotted boards that need replacing first'],
        ['Cedar shingles', 'Wash, let dry fully, prime bare areas', 'Penetrating options exist for a weathered look', 'Moisture trapped behind shingles'],
        ['Vinyl', 'Wash only', 'Needs paint made for vinyl, in colors not much darker than the original', 'Warping from heat if too dark'],
        ['Aluminum', 'Wash, remove chalk, prime bare metal', 'Bonding primer then acrylic', 'Dents and old chalky residue'],
        ['Brick or masonry', 'Clean, repair mortar, use breathable coatings', 'Do not seal in moisture', 'Efflorescence returning'],
      ],
    },
    {
      kind: 'steps',
      heading: 'From Pressure Wash to Final Coat',
      steps: [
        { title: 'Inspect and mark repairs', desc: 'Soft wood, split trim and failed caulk are noted before washing so repairs are scheduled, not discovered midway.' },
        { title: 'Wash gently', desc: 'Low pressure and a cleaning solution remove dirt and mildew without driving water behind boards.' },
        { title: 'Dry time, then scrape and sand', desc: 'Loose paint is removed back to a firm edge, and edges are feathered so they do not show through.' },
        { title: 'Prime bare spots and caulk', desc: 'Exposed wood is primed, then joints are sealed with a flexible exterior caulk.' },
        { title: 'Two finish coats', desc: 'Trim and siding get coats with enough dry time between them, applied within the label’s temperature range.' },
        { title: 'Final walk-around', desc: 'Drips, missed edges and hardware are checked in daylight before the site is cleaned up.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Details That Decide How Long Paint Lasts',
      items: [
        { title: 'Flat tops that hold water', text: 'Sills, porch rails and the tops of trim collect standing water, so they need extra primer and careful sealing.' },
        { title: 'Wood touching the ground', text: 'Lattice, skirt boards and steps wick moisture. Keeping the bottom edge sealed on all faces slows rot.' },
        { title: 'Fascia and soffits', text: 'Roof edges take overflow from gutters. Fix the gutters and the paint stops blistering.' },
        { title: 'Doors and garage doors', text: 'Sun-facing doors need a finish that tolerates heat, and a door that sticks should be fixed before painting.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'Older Foxborough Exteriors and Lead Rules',
      intro: 'Scraping exterior paint on a house built before 1978 is where lead-safe work rules come in.',
      permit: EPA_EXTERIOR,
    },
    {
      kind: 'checklist',
      heading: 'What to Settle Before Painting Starts',
      items: [
        'Who is responsible for trimming shrubs back from the walls?',
        'Is wood repair included in the quote, and at what rate if more is found?',
        'How many coats of primer and finish are planned?',
        'How will the crew protect plants, walkways and cars?',
        'What happens if rain interrupts the schedule?',
        'Are gutters, shutters and doors in the scope?',
      ],
    },
  ],
  faqs: [
    {
      q: 'When is the best time of year to paint a house exterior in Foxborough?',
      a: 'Late spring and early fall are generally the most dependable, because temperatures are moderate and humidity lower. Summer can work if the crew follows the shade, and the paint label’s temperature range is the real limit.',
    },
    {
      q: 'Why is the north side of my Foxborough house peeling first?',
      a: 'Shade keeps moisture on the wall, which breaks down adhesion and feeds mildew. Improving air flow, clearing gutters and trimming trees helps, along with careful cleaning and priming before the new coat.',
    },
    {
      q: 'Is it okay to repaint vinyl siding on my house?',
      a: 'Yes with paint formulated for vinyl and a color that is not much darker than the current one, since dark colors absorb heat and can warp panels. Check the siding maker’s guidance first.',
    },
    {
      q: 'Do I need to replace rotted wood before painting?',
      a: 'Soft or rotted wood should be repaired or replaced, since paint will not hold on it. A painter can point out suspect boards, and a carpenter can handle larger repairs.',
    },
    {
      q: 'How often do Foxborough homes need repainting outside?',
      a: 'It varies with exposure, siding and the quality of the last job. Fading, chalking, hairline cracks and peeling on sun or shade sides are the cues to watch for.',
    },
    {
      q: 'Does rain right after painting ruin the job?',
      a: 'Fresh paint needs time to set before rain, and the label gives a window. Crews watch forecasts and dew, and may stop early on a day when the weather turns.',
    },
  ],
  links: [
    { label: 'Interior painting in Foxborough', href: '/foxborough/interior-painting', note: 'Winter-friendly work for when the outside has to wait.' },
    { label: 'Best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'How paint types compare in freeze-thaw climates.' },
    { label: 'Foxborough painting overview', href: '/foxborough', note: 'All four services in one place.' },
    { label: 'Ask for a free estimate', href: '/contact', note: 'Send photos and details through the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'foxborough/cabinet-refinishing',
  title: 'Cabinet Refinishing in Foxborough, MA Kitchens',
  description:
    'Cabinet refinishing in Foxborough, MA: painted vs. replaced cabinets, oak and maple boxes, degreasing, finishes, door removal and what to ask first.',
  h1: 'Kitchen Cabinet Refinishing in Foxborough',
  lede:
    'A new finish on the cabinets you already own: how it works, when it is the smart move and when replacement makes more sense.',
  intro: [
    'Many Foxborough kitchens were built when stained oak or maple was the default, and the boxes are still solid even if the finish is worn, orange or dated. Refinishing keeps the cabinet structure and changes only the surface. When the layout works and the doors are sound, it is often the least disruptive way to change how a kitchen looks.',
    'It is also easy to do badly. Cabinets are handled every day, splashed with grease and wiped with cleaners, so a finish that was applied without proper degreasing and adhesion prep can chip within a year. This page explains what good cabinet work involves and how to decide between refinishing and starting over.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Side-by-Side',
      intro: 'The right answer depends on the condition of the boxes, not the age of the kitchen.',
      columns: ['Option', 'Best when', 'What changes', 'Trade-off'],
      rows: [
        ['Refinish (paint or new finish)', 'Boxes and doors are sound, layout works', 'Color and sheen only', 'Does not fix layout or worn hardware holes'],
        ['Reface', 'Boxes sound but door style is dated', 'New doors and veneer on frames', 'More cost and lead time than paint'],
        ['Replace', 'Boxes are damaged, swollen or the layout fails', 'Everything, including footprint', 'Highest cost and longest disruption'],
      ],
    },
    {
      kind: 'steps',
      heading: 'The Order of Work on a Cabinet Refinish',
      steps: [
        { title: 'Label and remove doors and drawers', desc: 'Every piece is numbered so it returns to its opening, and hinges and pulls are bagged by position.' },
        { title: 'Degrease, then scuff', desc: 'Years of cooking film is removed with a degreaser. Without this step, nothing sticks, however good the coating.' },
        { title: 'Repair and fill', desc: 'Dings, old hardware holes you want to move and open grain on oak are filled and sanded.' },
        { title: 'Bonding primer', desc: 'A primer designed for slick or previously finished surfaces goes on boxes and doors.' },
        { title: 'Thin coats of durable finish', desc: 'Two or more thin coats cure better than one thick coat, with light sanding between them.' },
        { title: 'Cure before rehang', desc: 'Doors are given time to harden before being rehung, then adjusted for even gaps.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Oak Grain, Maple and the Look You Actually Get',
      paragraphs: [
        'Oak has an open grain, and painted oak shows that texture unless the grain is filled first. Some owners like the texture; others want a smooth modern look and need a grain filler step added to the job. Maple and birch are tighter and paint to a smoother finish with less work.',
        'Raised-panel doors have grooves where finish can pool and drip, so they need more attention than flat slab doors. If you plan to replace door fronts later, tell the painter now, so effort is not spent on pieces that will go.',
        'Color matters beyond taste. Dark cabinets show dust and fingerprints; very light ones show cooking splash near the range. Test a door-size sample near the sink and the stove before choosing.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions That Separate Good Cabinet Work from Bad',
      items: [
        'Will doors and drawers be removed and finished off the box, or sprayed or brushed in place?',
        'What cleaner and primer are used, and how long is the cure before rehanging?',
        'How are oak grain and old hardware holes handled?',
        'Are the insides of boxes and the backs of doors included?',
        'Will the hinges be reused, or replaced with soft-close hardware?',
        'Where will the work be done so dust and fumes stay out of the kitchen?',
        'How do I care for the finish during the first weeks?',
      ],
    },
    {
      kind: 'cards',
      heading: 'Foxborough Kitchen Situations We Can Describe',
      intro: 'General patterns in older and newer New England kitchens.',
      items: [
        { title: 'Builder-grade oak from a past renovation', text: 'Solid frames with dated stain are the classic refinishing candidate, as long as doors are not warped.' },
        { title: 'Older kitchens with painted cabinets already', text: 'Several layers of paint build up in corners and door edges. Stripping or heavy sanding may be needed to get crisp lines.' },
        { title: 'Cabinets near the range hood', text: 'Grease is heaviest here, and failed finish shows first. Extra degreasing helps the new coat bond.' },
        { title: 'Swollen sink-base boxes', text: 'Swollen particleboard does not take finish. Those boxes are better replaced even if the doors are refinished.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Kitchen Refinish Through the Year',
      items: [
        { title: 'Cold months, closed windows', text: 'Heated houses cure finish well, but you may need to plan around closed windows and ventilation.' },
        { title: 'Humid Foxborough springs', text: 'Humidity rises, which can slow drying. Allow extra cure time.' },
        { title: 'Summer with windows cracked', text: 'Open windows help fumes leave, but very humid days still slow curing.' },
        { title: 'The pre-holiday rush', text: 'A popular window; schedule early if a finished kitchen is the goal before guests arrive.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'How long should I expect to be without my kitchen during a cabinet refinish in Foxborough?',
      a: 'It depends on the number of doors, the finish system and curing time. Doors are often away from the house for part of the job, and the kitchen is usable again once the boxes and doors are rehung, though the finish keeps hardening afterward.',
    },
    {
      q: 'Do painted kitchen cabinets scratch or chip easily?',
      a: 'Any finish can chip at edges and handle areas over time. Good prep, bonding primer and a durable topcoat reduce the risk, and gentle cleaning in the first weeks helps.',
    },
    {
      q: 'Can you change the color from dark stain to white?',
      a: 'Yes, with proper priming. Dark wood can bleed through light paint, so a stain-blocking primer and enough coats matter more than the paint itself.',
    },
    {
      q: 'Is it worth refinishing cabinets in an older home I plan to sell?',
      a: 'If the boxes are sound, a fresh finish can improve how a kitchen photographs and shows. Whether it is worth it depends on the rest of the kitchen, and a real estate agent can weigh in.',
    },
    {
      q: 'Can hardware holes be moved during refinishing?',
      a: 'Yes. Old holes are filled and sanded, and new ones drilled with a template. Choosing new pulls before the work starts avoids doing it twice.',
    },
    {
      q: 'Do I need to empty all my cabinets?',
      a: 'Doors and drawers come off, and boxes are usually emptied or masked. Plan for temporary storage for dishes and food for the duration.',
    },
  ],
  links: [
    { label: 'Kitchen cabinet painting vs. replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A longer look at the decision.' },
    { label: 'Interior painting in Foxborough', href: '/foxborough/interior-painting', note: 'Walls and trim to match the new cabinet color.' },
    { label: 'Cabinet refinishing in Needham', href: '/needham/cabinet-refinishing', note: 'The same service in another town on the list.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Describe your kitchen through the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'foxborough/commercial-painting',
  title: 'Commercial Painting in Foxborough, MA Businesses',
  description:
    'Commercial painting in Foxborough, MA: retail, offices, restaurants and warehouses along Route 1 and the town center, with after-hours scheduling.',
  h1: 'Commercial Painting for Foxborough Businesses',
  lede:
    'Interior and exterior painting for storefronts, offices, restaurants and industrial space, scheduled around the way your business actually runs.',
  intro: [
    'Foxborough’s commercial picture is unusual for a town its size. There is a traditional center around the Common with older buildings and storefronts, a busy Route 1 corridor, the Gillette Stadium and Patriot Place area with its stadium-day crowds, and industrial and office space off the highways. Each setting brings different painting needs and different times when the work can happen.',
    'A commercial paint job is as much about logistics as paint. Customers, deliveries and staff keep moving, so the plan has to cover access, drying times, odor and who signs off. This page lays out how that planning works for businesses in town.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Five Foxborough Building Types, Five Sets of Needs',
      items: [
        { title: 'Storefronts near the town center', text: 'Older masonry and wood fronts need careful prep, and signage, doors and trim have to read well from the sidewalk.' },
        { title: 'Route 1 retail and restaurants', text: 'High traffic, high wear. Washable finishes, quick turnaround and low-odor coatings matter most.' },
        { title: 'Quiet suites and clinics', text: 'Quiet, clean work in off hours, with attention to ventilation and door-by-door access.' },
        { title: 'Warehouses and light industrial', text: 'Large walls, high ceilings, floor markings and metal surfaces call for lifts and appropriate coatings.' },
        { title: 'Hospitality and event spaces', text: 'Calendar-driven, with work often squeezed between bookings.' },
      ],
    },
    {
      kind: 'steps',
      heading: 'Planning a Job Around an Occupied Space',
      steps: [
        { title: 'Walk the space with the manager', desc: 'Hours, deliveries, alarm codes and sensitive areas are mapped before the schedule is built.' },
        { title: 'Phase the work', desc: 'Sections close in sequence so the rest of the business keeps operating, with clear signs and barriers.' },
        { title: 'Pick coatings by use', desc: 'Low-odor, fast-curing products for sensitive spaces, durable finishes for heavy-contact walls.' },
        { title: 'Work in the off-hours window', desc: 'Nights, early mornings or closed days, depending on the business.' },
        { title: 'Walk-through and handoff', desc: 'The manager inspects each phase, and touch-ups are done before the next section begins.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices by Commercial Use',
      columns: ['Area', 'Typical finish', 'Why', 'Consideration'],
      rows: [
        ['Customer-facing walls', 'Washable eggshell or satin', 'Cleans easily and looks even', 'Test sheen under store lighting'],
        ['Kitchens and prep areas', 'Semi-gloss, moisture-tolerant', 'Handles steam and washdowns', 'Check food-area requirements with your inspector'],
        ['Corridors and offices', 'Scuff-resistant matte or eggshell', 'High-contact wear', 'Touch-up paint kept on site'],
        ['Metal and doors', 'Direct-to-metal or primer plus enamel', 'Rust control and durability', 'Surface prep is the key'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Have Ready Before Requesting a Quote',
      items: [
        'Approximate square footage and ceiling heights of each area.',
        'Hours when the space can be closed or is empty.',
        'Whether the building is leased and what the landlord requires for colors or approvals.',
        'Any brand or color standards you must match.',
        'Access constraints such as loading docks, alarms or secured areas.',
        'Whether exterior work will be visible from the street and needs a sign or entry refresh.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Working Beside the Common, Route 1 and the Highways',
      paragraphs: [
        'Each part of town sets its own limits. In the center, parking and sidewalk space are tight, so scaffolding and lifts need a plan and a short footprint. Along Route 1 there is more room but more traffic and customers arriving at all hours. Near the interstates, industrial and office buildings tend to have loading docks and large open floors, where the main questions are lift access and keeping dust away from stock and equipment.',
        'A good estimate for a commercial building in Foxborough says which of these applies to your site, who controls the parking and entrances, and how deliveries will move while the crew is on the premises.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Around Foxborough’s Business Calendar',
      intro: 'General guidance, since every business has its own busy periods.',
      items: [
        { title: 'Football season and event days', text: 'Businesses near the stadium area may want work finished well before major event weekends, and should confirm access limits on those days.' },
        { title: 'Holiday retail run-up', text: 'Retail owners usually want painting done before the fall rush, not during it.' },
        { title: 'Winter slow stretch', text: 'Interior projects often fit best when foot traffic is lower.' },
        { title: 'Exterior windows', text: 'Outside work follows the same spring and fall weather limits as any other building.' },
      ],
    },
    {
      kind: 'prose',
      heading: 'Leases, Landlords and Getting Approvals',
      paragraphs: [
        'If you rent your space, check the lease before choosing colors. Some landlords require approval of exterior colors or want walls returned to a neutral color at the end of the lease. Getting that in writing early saves a repaint.',
        'For multi-tenant buildings, coordinate with the property manager on access, noise and shared hallways. A short written plan with dates avoids surprises for neighbors.',
        'Older commercial buildings in town may also have lead-based paint layers, and the same EPA RRP rule that applies to homes applies to child-occupied facilities such as daycare space built before 1978.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can commercial painting in Foxborough be done after hours?',
      a: 'Often, yes. Evening, overnight and weekend schedules are common for occupied retail, restaurants and offices. Tell the painter your hours when requesting the estimate.',
    },
    {
      q: 'What keeps fumes from reaching shoppers during a store repaint?',
      a: 'Low-odor coatings, ventilation and phasing the work help. Larger jobs are often scheduled so areas can air out before the business reopens.',
    },
    {
      q: 'Who handles painting in a leased space, me or the landlord?',
      a: 'It depends on the lease. Read it for rules on colors, restoration and who pays, and get any approval in writing before work starts.',
    },
    {
      q: 'Can you repaint a warehouse with high ceilings?',
      a: 'High walls and ceilings are painted with lifts or scaffolding and often with spray equipment, which changes the prep and masking. A site visit sets the plan.',
    },
    {
      q: 'Do restaurants have special painting needs?',
      a: 'Kitchens and prep areas need washable, moisture-tolerant finishes, and the work has to be timed to avoid disrupting service. Check food-area requirements with your local health inspector.',
    },
    {
      q: 'How soon can I reopen after painting a retail space?',
      a: 'That depends on the products and the phase. Many coatings are dry to the touch within hours, but full cure takes longer, so heavy contact areas may need a buffer.',
    },
  ],
  links: [
    { label: 'Commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'Planning tips that apply across the state.' },
    { label: 'Exterior painting in Foxborough', href: '/foxborough/exterior-painting', note: 'Storefront and building exteriors in a New England climate.' },
    { label: 'Commercial painting in Quincy', href: '/quincy/commercial-painting', note: 'Same service in a larger coastal city.' },
    { label: 'Request a free estimate', href: '/contact', note: 'Tell us about your space through the form.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const foxboroughPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const foxboroughHub: LocalPage = {
  key: 'foxborough',
  title: 'Painting Contractors in Foxborough, MA',
  description:
    'Painting in Foxborough, MA: interior, exterior, cabinets and commercial work, with notes on older homes, shade and stadium-area business.',
  h1: 'Painting in Foxborough, Massachusetts',
  lede:
    'A local guide to painting a home or business in Foxborough, with links to each service and what makes this town’s buildings different.',
  intro: [
    'Foxborough is known worldwide for its stadium, but most painting questions here are about ordinary buildings: a Victorian near the Common, a colonial on a wooded street, a kitchen that has not changed in decades, a shop on Route 1. Each calls for a different approach.',
    'Mass Painters Pro offers four services in town: interior painting, exterior painting, cabinet refinishing and commercial painting. You request a free estimate through the form on the site. Below is a short orientation to how Foxborough’s housing, weather and business mix affect each one.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A Town Built Around Straw Hats and Highways',
      paragraphs: [
        'In the nineteenth century Foxborough’s economy rested on the Union Straw Works, begun in 1853, which grew into one of the largest straw manufacturers around and employed thousands in factories and at home. That era shaped the older housing near the center, with Victorian detail, porches and layered trim that reward careful preparation.',
        'Later growth followed the roads. Route 1, Route 140, Route 106 and the interstates brought newer subdivisions, shopping and, eventually, the stadium. The result is a town with very old and very new buildings side by side, which is why a single approach to painting does not fit.',
      ],
    },
    {
      kind: 'cards',
      heading: 'The Four Services, Matched to Foxborough Buildings',
      items: [
        { title: 'Rooms, stairwells and trim', text: 'Plaster and layered trim in older houses, drywall in newer ones, and lead-safe habits when a house predates 1978.' },
        { title: 'Siding and weather', text: 'Shade, moisture and freeze-thaw on wood, vinyl and shingle siding in an inland climate.' },
        { title: 'Oak and maple cabinets', text: 'New finishes on sound oak and maple cabinets, and honest talk about when replacing is smarter.' },
        { title: 'Shops and workspaces', text: 'Storefronts, offices, restaurants and warehouses, scheduled around the way the business runs.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions Worth Asking Any Painter You Consider',
      items: [
        'Do you work in a way that follows lead-safe rules on houses built before 1978?',
        'What does the quote include for repairs, priming and the number of coats?',
        'How will furniture, floors, plants and landscaping be protected?',
        'What is the plan if weather delays the exterior work?',
        'Who is on the crew, and who will I speak with if I have a concern?',
        'How is final cleanup and the walk-through handled?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing the Right Month for the Right Job',
      items: [
        { title: 'Thaw and wash season', text: 'Good for washing and prep outside once things dry out; interior work is a steady option.' },
        { title: 'June through August outside', text: 'Prime exterior time, with shade-following for hot walls and care on humid days.' },
        { title: 'September, the second outside window', text: 'A second exterior window, and a busy one for kitchens ahead of the holidays.' },
        { title: 'Months for rooms and cabinets', text: 'Interior painting, cabinet work and planning for next year’s exterior.' },
      ],
    },
    {
      kind: 'permit',
      heading: 'One Rule Every Older-Home Owner Should Know',
      intro: 'The federal lead-safe rule applies to contractors working on pre-1978 homes. This is the official summary.',
      permit: EPA_HUB,
    },
    {
      kind: 'prose',
      heading: 'Painting Around the Stadium Crowds and Route 1 Traffic',
      paragraphs: [
        'Few towns this size have a stadium, a retail district and a historic center within a short drive of each other, and that mix shows up in scheduling. A shop near Patriot Place may want its repaint done before the fall football weekends. A homeowner on a quiet street may only worry about weather. An office along Route 1 may need quiet hours and a crew that can finish a floor over a weekend.',
        'When you request an estimate, mention where the building is and when it is busiest. It helps a painter judge access, parking for the crew and the days that are best avoided, and it keeps the schedule realistic instead of optimistic.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Where to Go Next',
      paragraphs: [
        'If you are planning a project, the pages for each service go deeper on prep, materials and timing. The estimate form on the contact page is where you describe the job, and a short description with photos is the quickest way to get a meaningful answer.',
        'If you are comparing towns or have a second property nearby, the same services are available in other Massachusetts cities, with pages written for each place.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What painting services are available in Foxborough?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page on this site with details specific to the town.',
    },
    {
      q: 'How do I get an estimate for painting in Foxborough?',
      a: 'Use the free estimate form on the site. Describe the job, mention the age of the building and add photos if you can.',
    },
    {
      q: 'Are older Foxborough homes harder to paint?',
      a: 'Often they take more prep, since layered paint, plaster and wood trim need attention, and a pre-1978 house brings lead-safe rules into play.',
    },
    {
      q: 'Can I do interior and exterior painting in the same project?',
      a: 'Yes, and many owners schedule exterior work in the warm months and interior work in winter. You can describe both on the estimate form.',
    },
    {
      q: 'Do you paint commercial buildings in Foxborough?',
      a: 'Yes, including offices, retail, restaurants and industrial space, with scheduling built around when the business can close or is empty.',
    },
  ],
  links: [
    { label: 'Interior painting in Foxborough', href: '/foxborough/interior-painting', note: 'Rooms, trim and older plaster.' },
    { label: 'Exterior painting in Foxborough', href: '/foxborough/exterior-painting', note: 'Weather, shade and siding.' },
    { label: 'Cabinet refinishing in Foxborough', href: '/foxborough/cabinet-refinishing', note: 'Kitchens that keep their layout.' },
    { label: 'Commercial painting in Foxborough', href: '/foxborough/commercial-painting', note: 'Storefronts and workspaces.' },
    { label: 'Request a free estimate', href: '/contact', note: 'The form is the way to start.' },
  ],
};
