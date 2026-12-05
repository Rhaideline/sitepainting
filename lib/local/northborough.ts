import type { CityProfile, LocalPage } from './types';

/*
 * NORTHBOROUGH, MA.
 *
 * Sources read via search results for this town (town pages themselves could
 * not be opened, so no permit facts are claimed):
 *  - Point2, City-Stats (ACS 2023) and Homes.com area pages: median year built
 *    between 1968 and 1975 depending on the source; about 76% of housing units
 *    are detached single-family homes; antique colonials from the 1700s remain
 *    along Main Street
 *  - Town of Northborough historic resources survey pages (Phase I and II
 *    reports) and National Register page: Meeting House Common Historic
 *    District created in 1973 for nine properties on Whitney, Church and
 *    Pleasant streets; Peter Whitney Parsonage at 97 Main Street; Gale Library
 *    at 34 Main Street
 */

export const northboroughProfile: CityProfile = {
  slug: 'northborough',
  county: 'Worcester County',
  zips: ['01532'],
  areas: ['Main Street corridor', 'Meeting House Common', 'Route 20 corridor', 'Route 9 corridor'],
  housing:
    'Public data sources put the median year a Northborough home was built between 1968 and 1975, and about three quarters of the housing units are detached single-family houses. That points to a town made mostly of postwar and 1970s to 1990s colonials, capes, ranches and splits, with antique colonials from the 1700s still standing along Main Street. A local survey of historic resources has inventoried the older buildings.',
  ground:
    'Northborough sits in central Massachusetts, with the Assabet River running through town and Routes 20 and 9 crossing it. Hilltop lots take wind and full sun, lower lots near the river and wetlands stay damp and shaded, and the winters bring repeated freeze and thaw. Many lots are wooded, so needles, pollen and leaf debris land on siding and trim.',
  landmarks: [
    'Meeting House Common Historic District (Whitney, Church and Pleasant streets, created 1973)',
    'Peter Whitney Parsonage, 97 Main Street',
    'Gale Library, 34 Main Street',
    'Assabet River',
  ],
  roads: ['Route 20', 'Route 9', 'Main Street', 'Interstate 290'],
  permits: [],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'northborough/interior-painting',
  title: 'Interior Painting in Northborough, MA: Colonials & Capes',
  description:
    'Interior painting for Northborough, MA homes: 1970s colonials, capes and ranches, plus antique Main Street houses. Prep, trim, lead-safe work, finish.',
  h1: 'Interior Painting for Northborough’s Colonials, Capes and Antiques',
  lede:
    'From a 1980s four-bedroom colonial to a farmhouse older than the town’s first library, here is what repainting the inside of a Northborough home involves.',
  intro: [
    'The median Northborough house was built somewhere between 1968 and 1975, depending on which public data source you trust. That puts the typical interior in the era of the center-hall colonial, the raised ranch and the cape with a shed dormer. Roughly three out of four homes here are detached single-family houses, so most interior jobs are whole-house or several-room projects, not a single apartment room.',
    'The older end of the stock matters too. Main Street still has antique colonials from the 1700s, and the town has surveyed its historic buildings in a formal inventory. Inside a house like that you may find plaster over lath, wide pine floors, hand-planed window casings and twelve or more coats on the trim. The first question on any Northborough interior estimate is the age of the house, because it decides how the surfaces are prepared.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading a Northborough House by Its Year',
      paragraphs: [
        'A house from the late 1960s or 1970s usually has drywall walls, hollow-core doors and stock colonial trim. The paint problems are ordinary ones: tape joints that ghost through, nail pops from lumber drying out, and ceilings sprayed with a rough texture that holds dust. Homes from the 1980s and 1990s add cathedral ceilings, two-story foyers and open kitchen-to-family-room plans where one long wall can run twenty feet with no break for a lap line.',
        'Older houses behave differently. Plaster cracks along the lines where the lath moves, and a patch that is not keyed in and primed will flash under a satin coat. Ceilings that were once whitewashed or calcimine-painted can lift in sheets if they are wetted carelessly, so the first step is testing a small spot, not rolling a full coat.',
        'None of this is a reason to hesitate. It is a reason to ask your painter what era they think the walls are, and how the prep changes because of it.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Lead-Safe Prep Before You Sand an Older Wall',
      intro:
        'Federal rules treat paint in homes built before 1978 as possibly lead-based, and many Northborough houses fall on that side of the line. This is the general order of work, not a promise about any one house.',
      steps: [
        {
          title: 'Date the house',
          desc: 'Deed history, the assessor card or a neighbor who has lived on the street a long time will usually tell you if the house predates 1978.',
        },
        {
          title: 'Seal off the room',
          desc: 'Plastic goes over floors and doorways, vents are closed, and furniture is moved out or wrapped before any scraping starts.',
        },
        {
          title: 'Scrape only what is loose',
          desc: 'Intact paint is not the main risk. Chipping paint, window sashes and door edges are, because friction turns them into dust.',
        },
        {
          title: 'Wet-clean, then vacuum',
          desc: 'Dry sweeping spreads fine dust. Damp wipes and a HEPA vacuum collect it instead.',
        },
        {
          title: 'Prime every bare spot',
          desc: 'Spot primer under the finish coat keeps sheen even and stops patched areas from showing in side light.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Finish Goes Where in a Typical Northborough Floor Plan',
      intro: 'A starting point for the walkthrough, not a rule. Light and use decide the final call.',
      columns: ['Space', 'Usual sheen', 'Why it suits', 'Watch for'],
      rows: [
        ['Two-story foyer', 'Eggshell', 'Forgiving on tall walls and easy to touch up', 'Scaffold or tall ladder needed for cut-in lines'],
        ['Family room off kitchen', 'Matte or eggshell', 'Hides roller texture on long open walls', 'Lap marks if the wall is rolled in sections'],
        ['Cape upstairs bedrooms', 'Flat or matte', 'Sloped ceilings catch window light', 'Knee-wall scuffs and closet corners'],
        ['Kitchen and baths', 'Satin', 'Steam and splatter wipe off', 'Failed caulk at tub, sink and backsplash'],
        ['Doors and casings', 'Semi-gloss', 'Hard film resists fingerprints', 'Old gloss needing deglossing before primer'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Spots That Fail First in Local Interiors',
      items: [
        {
          title: 'Basement stair walls',
          text: 'Wooded lots with a high water table leave damp lower levels. Flaking and white mineral crust mean the moisture comes first, the coating second.',
        },
        {
          title: 'Sill corners behind January glass',
          text: 'January condensation runs down the glass and soaks the sill. Bubbled paint there is a sign to check for rot before repainting.',
        },
        {
          title: 'Stair rail and spindles',
          text: 'Hands wear a path through the finish on colonial stairs. Light sanding and a durable enamel last longer than another coat of wall paint.',
        },
        {
          title: 'Garage-entry mudroom',
          text: 'Boots, bags and salt tracked in from the driveway scuff the lower wall. A scrubbable sheen there saves a repaint.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Settle Before the Walkthrough Ends',
      items: [
        'Is the house older than 1978, and how will lead-safe prep be handled if it is?',
        'Are ceilings, closets and the basement stairs inside the scope?',
        'Which rooms have water stains, and has the source been fixed?',
        'How will floors, banisters and furniture be protected?',
        'What sheen is planned for trim, and will it match on every floor?',
        'How are patches in plaster primed before the finish coat?',
        'What is the cleanup routine at the end of each day?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'An Indoor Calendar for a New England Winter Town',
      items: [
        { title: 'Deep-winter indoor work', text: 'Heating season dries the air and patches cure fast, but windows stay shut, so low-odor products and fans matter.' },
        { title: 'Spring-thaw indoor work', text: 'Windows can open and rooms ventilate well, though spring thaw makes basements their dampest.' },
        { title: 'Humid-summer indoor work', text: 'Humidity slows how fast some finishes set. Air conditioning or a dehumidifier helps trim coats cure.' },
        { title: 'Pre-holiday indoor work', text: 'Cooler, drier air and the lead-up to the holidays make this a busy window for kitchens and living rooms.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'My Northborough house was built in the 1970s. Do I need to worry about lead paint?',
      a: 'Federal rules use 1978 as the cutoff, so a house built before then is treated as possibly containing lead-based paint. A house built later is generally not a concern, but the age should be confirmed.',
    },
    {
      q: 'Can plaster walls in an older Northborough home be painted without replastering?',
      a: 'Often yes. Cracks are cleaned out, repaired, spot-primed and blended before the finish coats. Badly loose plaster is a different job and may need a plasterer first.',
    },
    {
      q: 'How long does a whole-house interior repaint usually take?',
      a: 'It depends on the number of rooms, the amount of repair and how much trim is involved. The estimate visit is the right time to get a schedule for your specific house.',
    },
    {
      q: 'Should the ceilings be painted when I repaint the walls of a colonial?',
      a: 'If the ceilings are stained, yellowed or dull next to fresh walls, the contrast will show. Many owners include them so the whole room reads as one finish.',
    },
    {
      q: 'What is the best way to get a paint estimate for the inside of my home?',
      a: 'Use the free estimate form on the site, list the rooms and the age of the house, and mention anything like stains or peeling. A walkthrough then sets the exact scope.',
    },
  ],
  links: [
    { label: 'exterior painting in Northborough', href: '/northborough/exterior-painting', note: 'If the siding or trim outside is due as well.' },
    { label: 'cabinet refinishing for Northborough kitchens', href: '/northborough/cabinet-refinishing', note: 'Kitchens are often scoped together with the walls.' },
    { label: 'lead paint in older Massachusetts homes', href: '/blog/lead-paint-older-massachusetts-homes', note: 'Background on the rules for pre-1978 houses.' },
    { label: 'request a free estimate', href: '/contact', note: 'Use the online form to describe your rooms.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'northborough/exterior-painting',
  title: 'Exterior Painting Northborough MA: Siding, Trim, Seasons',
  description:
    'Exterior house painting in Northborough, MA: wooded lots, freeze-thaw, vinyl, cedar and clapboard siding, plus the spring-to-fall window that works.',
  h1: 'Exterior House Painting in Northborough, Massachusetts',
  lede:
    'Wind on the hilltops, shade by the Assabet River and a hard winter on every wall. What that means for paint on a Northborough home.',
  intro: [
    'An exterior paint job in Northborough is mostly a question of what the weather has already done to the wood. The Assabet River runs through town, Routes 20 and 9 cross it, and many lots are wooded. Shaded walls stay damp and grow mildew, open hilltop walls take wind-driven rain and strong sun, and every wall goes through repeated freeze and thaw between November and March.',
    'Housing here is mostly single-family, with a median build year between 1968 and 1975 according to public sources. So most exteriors are 1970s to 1990s colonials and capes in cedar clapboard, shingle, T1-11 panel or vinyl, plus a handful of antique houses on and near Main Street with much older wood underneath the paint.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What Shade, Sun and Wind Do Around Town',
      paragraphs: [
        'North and east walls under mature oaks and pines are the first to go green. Mildew feeds on pollen and leaf litter, and it grows through paint that has gone chalky. Washing it off is the start of any job, not an extra, and it is why the shaded side of a house often needs more prep than the sunny side.',
        'South and west walls fail the other way. Strong sun bakes the surface, dries out the binder and leaves fine chalk that comes off on your hand. Paint over that without cleaning and it never bonds, which is why a bare palm test is a useful five-second check.',
        'Hilltop lots add wind-driven rain that pushes water behind the bottom edge of clapboards and into end grain. Look at the bottom row of siding and the corner boards first; rot starts there.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found on Local Houses and How Each Takes Paint',
      columns: ['Siding', 'Typical home', 'Paint behavior', 'Prep focus'],
      rows: [
        ['Cedar clapboard', 'Antique and 1980s colonials', 'Holds paint well when sealed at the ends', 'Scraping, spot priming, caulking butt joints'],
        ['Cedar shingle', 'Capes and contemporaries', 'Absorbs a lot of coating', 'Washing, back-brushing, check for cupped shingles'],
        ['T1-11 panel', '1970s to 1990s homes', 'Edges swell if water gets in', 'Seal bottom edges, replace delaminated sheets'],
        ['Vinyl', 'Many later colonials', 'Can be painted in a compatible color', 'Dark colors can warp it, so color choice has limits'],
        ['Aluminum', 'Mid-century capes and ranches', 'Takes paint after cleaning', 'Remove chalk, prime bare metal'],
      ],
    },
    {
      kind: 'steps',
      heading: 'Order of Work on a Northborough Clapboard Colonial',
      steps: [
        { title: 'Walk the house with a screwdriver', desc: 'Probing sills, corner boards and window trim shows soft wood that paint will not fix.' },
        { title: 'Wash the whole house', desc: 'A low-pressure wash with mildew treatment removes chalk and growth without driving water behind the siding.' },
        { title: 'Scrape and sand', desc: 'Loose edges are feathered. On pre-1978 houses this is done with lead-safe containment and wet methods.' },
        { title: 'Repair and caulk', desc: 'Wood repairs come first, then flexible caulk at joints that move, never at the bottom of clapboards where water must drain.' },
        { title: 'Prime bare wood and coat twice', desc: 'Primer goes on every bare patch, then two finish coats, with the first allowed to dry fully before the second.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'The Calendar That Actually Works Outdoors Here',
      intro: 'Most acrylic exterior coatings need dry surfaces and air above roughly 35 to 50 degrees, so the product label sets the real limit.',
      items: [
        { title: 'Washing weeks after the thaw', text: 'Walls are drying out after the thaw. Good for washing and repairs, with painting starting once nights stay above freezing.' },
        { title: 'Pollen-season painting days', text: 'Stable temperatures and long days, though pollen season can settle on wet paint if the schedule is careless.' },
        { title: 'Following the shade in midsummer', text: 'Hot walls dry paint too quickly. Following the shade around the house gives better adhesion.' },
        { title: 'Early-autumn curing weather', text: 'Cooler, drier air and long curing days make this a strong window, ending when dew or frost shortens the painting day.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Warning Signs a Homeowner Can Spot From the Driveway',
      items: [
        { title: 'Alligatoring', text: 'A scaled pattern means old coats have lost flexibility. They need to be removed or stabilized before new paint.' },
        { title: 'Peeling at the bottom row', text: 'Water pooling at the base of the wall is the cause, and it needs to be corrected or the new paint fails the same way.' },
        { title: 'Dark streaks under gutters', text: 'Overflowing or clogged gutters keep one stretch of wall wet. Fix the gutter before the coating.' },
        { title: 'Open caulk at windows', text: 'Gaps let rain into the casing. Replacing it is cheap relative to the rot it prevents.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Pin Down Before Anyone Sets Up a Ladder',
      items: [
        'Which surfaces will be repaired or replaced, and who does the carpentry?',
        'How will mildew be treated, and how are plants protected?',
        'Is the house older than 1978, and what lead-safe steps apply?',
        'How many coats are planned, and is primer included on bare wood?',
        'How are the windows, gutters and fixtures masked?',
        'What happens if rain interrupts a stage of the work?',
        'Is a homeowners association or any local approval involved for color?',
      ],
    },
  ],
  faqs: [
    {
      q: 'When is the best month to paint the outside of a house in Northborough?',
      a: 'Late spring and early fall tend to give the steadiest temperatures and dry spells. The product label sets the minimum temperature, so the exact window changes year to year.',
    },
    {
      q: 'Can I paint vinyl siding on my Northborough colonial?',
      a: 'It can be done with paint made for vinyl, but dark colors absorb heat and can warp panels. Staying near the original color or lighter is the safer route.',
    },
    {
      q: 'Why does the north side of my house keep turning green?',
      a: 'Shade, tree cover and slow drying let mildew grow. Washing, a mildew-resistant coating and trimming back branches all help slow it.',
    },
    {
      q: 'Does an older Main Street area home need special treatment?',
      a: 'Old wood often carries many paint layers and may contain lead, so careful prep and gentle cleaning matter. Check with the town for any review rules on your property before changing colors.',
    },
    {
      q: 'How do I know if my siding needs repair before painting?',
      a: 'Probe the lowest boards, the sills and the corner boards with a screwdriver. Soft or crumbling wood should be repaired or replaced rather than painted over.',
    },
  ],
  links: [
    { label: 'interior painting in Northborough', href: '/northborough/interior-painting', note: 'Combine inside and outside work in one visit.' },
    { label: 'best exterior paint for New England weather', href: '/blog/best-exterior-paint-new-england-weather', note: 'How coatings handle freeze-thaw.' },
    { label: 'exterior painting in Westborough', href: '/westborough/exterior-painting', note: 'The neighboring town, if you own there too.' },
    { label: 'free estimate form', href: '/contact', note: 'Send photos and a short description.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'northborough/cabinet-refinishing',
  title: 'Cabinet Refinishing in Northborough, MA: Refinish or Replace',
  description:
    'Kitchen cabinet refinishing in Northborough, MA: oak and maple boxes from the 1980s and 90s, sprayed finishes, door repair, and when replacing makes sense.',
  h1: 'Kitchen Cabinet Refinishing in Northborough',
  lede:
    'Solid cabinet boxes from the 1970s to 1990s often outlive their finish. Here is how refinishing compares with replacing in a Northborough kitchen.',
  intro: [
    'With a median build year between 1968 and 1975 and most homes single-family, Northborough has a lot of kitchens that are thirty to fifty years old. Many still have the original cabinet boxes in oak, maple or birch veneer, with raised-panel doors and a yellowed clear coat. The boxes are usually sturdy. It is the finish, the hardware and the layout that feel dated.',
    'That is the reason refinishing is worth looking at before demolition. If the layout works, the countertop stays and the boxes are straight, a new finish can change the look of the room without new cabinetry. If the layout is the problem, a refinish will not fix it, and a good painter should say so.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What Thirty-Year-Old Cabinets in a Colonial Kitchen Are Made Of',
      paragraphs: [
        'Colonial and raised-ranch kitchens from the 1980s and 1990s usually have face-frame cabinets with solid wood frames and doors and plywood or particleboard sides. Oak is the most common, and its open grain will show through paint unless filled. Maple and birch have a tighter grain and paint more smoothly.',
        'Cape and ranch kitchens from earlier decades may have flat-panel birch or plywood doors, often with several coats of enamel built up over time. Those layers have to be assessed before anything new goes on, because thick, cracked paint will telegraph through any finish.',
        'Particleboard-box cabinets deserve a straight look. Where the edges have swollen from sink water, refinishing hides the problem for a while, but replacement of that piece may be the better call.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Three Paths for a Tired Northborough Kitchen',
      columns: ['Option', 'Best when', 'Limits', 'Disruption'],
      rows: [
        ['Refinish (paint or stain)', 'Boxes are sound and the layout works', 'Cannot change door style or layout', 'Doors leave for finishing, kitchen mostly usable'],
        ['Reface (new doors on old boxes)', 'You want a new door profile', 'Boxes are still the old ones', 'Moderate, with some carpentry'],
        ['Replace', 'Layout or boxes are failing', 'Needs countertop and often flooring work', 'High, kitchen is out of service'],
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Door Goes From Yellow Oak to a Durable Finish',
      steps: [
        { title: 'Label and remove', desc: 'Doors, drawer fronts and hardware are numbered so every piece returns to its own opening.' },
        { title: 'Degrease thoroughly', desc: 'Years of cooking oil sit on the doors nearest the range. If it is not removed, paint fails to bond.' },
        { title: 'Sand, fill and repair', desc: 'Dents, chipped edges and, on oak, open grain are filled where a smooth look is wanted.' },
        { title: 'Prime with a bonding coat', desc: 'A bonding primer made for slick or stained surfaces is the layer that holds everything on.' },
        { title: 'Spray the finish in thin coats', desc: 'Sprayed coats lay flatter than brushed ones and leave fewer marks, with drying time between each.' },
        { title: 'Reinstall with adjusted hinges', desc: 'Doors are rehung, aligned and fitted with the old or new hardware.' },
      ],
    },
    {
      kind: 'cards',
      heading: 'Kitchen Layouts Common in Local Homes and What They Mean for Cabinets',
      items: [
        { title: 'U-shaped colonial kitchen', text: 'Corners and lazy Susans see the most wear. Check the hinges and the corner doors first.' },
        { title: 'Narrow cape kitchen aisles', text: 'Narrow aisles mean doors and drawers get constant contact. A tougher finish pays off.' },
        { title: 'Open kitchen in a raised ranch', text: 'Cabinets are visible from the living area, so the color should work with the adjoining room.' },
        { title: 'Island kitchen in a later colonial', text: 'The island back panel is often exposed and needs the same finish as the doors.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Ask About Hardware, Finish and Down Time',
      items: [
        'Will doors be sprayed off-site or in place, and for how many days is the kitchen affected?',
        'Is a bonding primer and a cabinet-grade topcoat part of the plan?',
        'How is oak grain handled if you want a smooth painted look?',
        'Will existing hinges be reused, and are soft-close upgrades possible?',
        'How are countertops and appliances protected during sanding and spraying?',
        'What does the finish need in the first weeks, and how should it be cleaned?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'When the Kitchen Can Be Out of Action',
      items: [
        { title: 'Cabinet work in a heated February house', text: 'Heated homes keep a steady temperature, which suits finishing. Ventilating without losing heat takes planning.' },
        { title: 'Cabinet work with April windows open', text: 'Open windows help clear fumes, and kitchens are usually free of holiday cooking.' },
        { title: 'Cabinet work in humid July air', text: 'High humidity can slow the cure of some coatings, so air conditioning or a dehumidifier helps.' },
        { title: 'Cabinet work before Thanksgiving', text: 'Many owners want the kitchen back before Thanksgiving, so work is often done in September and October.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can oak cabinets in my Northborough kitchen be painted smooth?',
      a: 'The grain can be filled so the painted surface looks smooth, but it is an added step. Without filling, the grain pattern will still be visible through the paint.',
    },
    {
      q: 'Is it better to paint cabinets by brush or by spray?',
      a: 'Spraying generally leaves a flatter, more even finish on doors, while brushing is useful for fixed frames. Many jobs use both.',
    },
    {
      q: 'Are my 1980s oak kitchen cabinets sound enough to refinish?',
      a: 'If the boxes are solid, the doors are straight and the layout works, refinishing is a realistic option. Swollen particleboard or a layout you dislike points toward replacement.',
    },
    {
      q: 'Will refinished cabinets chip where my hands touch them?',
      a: 'A properly prepared, primed and cured finish wears well, but high-contact spots near handles and the range see the most use. Cleaning gently and avoiding harsh cleaners helps.',
    },
    {
      q: 'Can I change the cabinet color from dark stain to white?',
      a: 'Yes, going from a dark stain to a light paint is a common request. It needs thorough priming so the tannins in the old finish do not bleed through.',
    },
  ],
  links: [
    { label: 'kitchen cabinet painting versus replacement', href: '/blog/kitchen-cabinet-painting-vs-replacement', note: 'A fuller comparison of the options.' },
    { label: 'interior painting in Northborough', href: '/northborough/interior-painting', note: 'Paint the walls to match the new cabinet color.' },
    { label: 'cabinet refinishing in Shrewsbury', href: '/shrewsbury/cabinet-refinishing', note: 'The neighboring town, if you own there too.' },
    { label: 'request a free estimate', href: '/contact', note: 'Include photos of your doors and layout.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'northborough/commercial-painting',
  title: 'Commercial Painting in Northborough, MA: Offices & Retail',
  description:
    'Commercial painting in Northborough, MA: offices, retail, medical and light-industrial space along Routes 20 and 9, scheduled around staff and customers.',
  h1: 'Commercial Painting for Northborough Businesses',
  lede:
    'Offices, shops and light-industrial space along the town’s main routes. How to plan a repaint without shutting the business down.',
  intro: [
    'Northborough’s businesses cluster along Routes 20 and 9 and near Main Street, with Interstate 290 close by. That gives the town a mix of small retail strips, professional offices, medical suites and light-industrial units, most of them in buildings from the postwar decades onward. Each of these has a different painting problem, and the right schedule depends more on how the space is used than on its square footage.',
    'A commercial repaint is less about color and more about logistics: when the space is empty, how fast the finish dries, how odors are managed and who needs access to what. This page covers the questions worth settling before the work starts.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'Scope Items an Owner or Property Manager Should Confirm in Writing',
      items: [
        'Which walls, ceilings, doors, frames and railings are included?',
        'Are there surfaces such as metal, block or previously coated drywall that need specific primers?',
        'What are the working hours, and which areas stay open to staff or customers?',
        'How are furniture, equipment and inventory moved and protected?',
        'What products and odor levels are planned, and how is ventilation handled?',
        'Who handles access, alarms and key control after hours?',
        'What does the final walkthrough and touch-up process look like?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Business Buildings Along the Main Routes',
      paragraphs: [
        'Retail strips along Route 20 and Route 9 usually combine drywall interiors, painted block or EIFS exteriors and metal storefront frames. Each material takes a different primer, so one color scheme can mean three preparation methods. Entry doors and metal frames take the most abuse and are usually worth a tougher coating.',
        'Professional and medical offices have hallways, waiting areas and exam rooms that need washable finishes. Scuffs build up at corners and along the walls where carts and chairs run. Corner guards and a more durable sheen in those zones reduce touch-ups later.',
        'Light-industrial and flex space tends to have high ceilings, block walls and exposed structure. Access equipment and the safety plan matter as much as the coating, and floors, loading doors and line markings may be part of the same project.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Zone-by-Zone Sequencing for an Occupied Suite',
      steps: [
        { title: 'Walk the space during business hours', desc: 'Seeing traffic patterns shows which areas can be closed off and when.' },
        { title: 'Divide the space into zones', desc: 'Painting one zone at a time lets the rest of the business keep running.' },
        { title: 'Schedule the loudest or smelliest work after hours', desc: 'Prep, sanding and strong-odor coatings are done in the evening or on weekends where possible.' },
        { title: 'Set clear return times', desc: 'Each zone gets a time when staff and customers can safely use it again.' },
        { title: 'Inspect before opening', desc: 'A walkthrough before reopening catches missed spots while the crew is still there.' },
      ],
    },
    {
      kind: 'compare',
      heading: 'Coatings by Surface in a Typical Commercial Space',
      columns: ['Surface', 'Common coating', 'Why it fits', 'Watch for'],
      rows: [
        ['Office drywall', 'Low-odor acrylic, eggshell', 'Washable and fast to return to use', 'Visible seams under side light'],
        ['Corridor corners and wainscot height', 'Satin or semi-gloss', 'Resists scuffs from carts and bags', 'Cart marks need cleaning before painting'],
        ['Metal doors and frames', 'Direct-to-metal enamel', 'Holds up to heavy use', 'Rust spots need treatment first'],
        ['Block walls', 'Block filler, then acrylic', 'Fills the pores for an even finish', 'Efflorescence if moisture is present'],
        ['Exterior storefront trim', 'Exterior acrylic enamel', 'Stands up to weather and traffic', 'Salt and plow splash near entries'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Interruptions Worth Planning For Before They Happen',
      items: [
        { title: 'Delivery windows', text: 'Retail and light-industrial tenants have fixed deliveries. Paint zones should not block them.' },
        { title: 'Patient or client privacy', text: 'Medical and professional offices need screening, so work areas are sealed from view and files are protected.' },
        { title: 'Fire and alarm systems', text: 'Smoke detectors and sprinkler heads must be masked or protected, and the system status coordinated with the building.' },
        { title: 'Lease and landlord rules', text: 'Some tenants must restore colors at lease end, or need landlord approval before changing them.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing a Slow Period for Each Type of Business',
      items: [
        { title: 'Route 20 shops and storefronts', text: 'Late January through early March is typically slower, before spring traffic and well after the holiday rush.' },
        { title: 'Quiet summer office weeks', text: 'Summer weeks and holiday breaks often leave more of the staff away, easing scheduling.' },
        { title: 'Clinic and medical suites', text: 'Weekends and evenings are usually the only windows, so work is split into short phases.' },
        { title: 'Storefront exteriors', text: 'Late spring through early fall suits outdoor coatings, with storefront work timed outside peak customer hours.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Northborough office be painted while employees are working?',
      a: 'Often yes, if the space is split into zones and the strongest work is done after hours. Low-odor products also make daytime work more practical.',
    },
    {
      q: 'What paint is best for a busy retail storefront?',
      a: 'Durable, washable finishes in satin or semi-gloss are common in high-contact areas, with a more matte finish on large wall surfaces. The surface material sets the primer.',
    },
    {
      q: 'Do I need to move everything out before painters arrive?',
      a: 'Not necessarily. Contents are often moved to the center of a room and covered, or relocated in phases. Agree who handles it before the work starts.',
    },
    {
      q: 'How should I compare commercial painting proposals?',
      a: 'Compare scope in detail: surfaces, prep, coats, hours of work and cleanup. Proposals that look alike on the surface can differ widely in what they leave out.',
    },
    {
      q: 'Can a property manager get a single proposal for several units?',
      a: 'The free estimate form lets you describe multiple spaces together. A walkthrough then sets whether they are bid as one project or phased.',
    },
  ],
  links: [
    { label: 'commercial painting tips for Massachusetts businesses', href: '/blog/commercial-painting-tips-massachusetts-businesses', note: 'General planning guidance.' },
    { label: 'interior painting in Northborough', href: '/northborough/interior-painting', note: 'For owners who also repaint a home.' },
    { label: 'commercial painting in Westborough', href: '/westborough/commercial-painting', note: 'A neighboring business district.' },
    { label: 'request a free estimate', href: '/contact', note: 'Describe the space and your hours.' },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const northboroughPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const northboroughHub: LocalPage = {
  key: 'northborough',
  title: 'Painting Contractor in Northborough, MA | Mass Painters Pro',
  description:
    'House and business painting in Northborough, MA: interior, exterior, cabinet refinishing and commercial work, shaped by the town’s housing and weather.',
  h1: 'Painting in Northborough, Massachusetts',
  lede:
    'A guide to painting in a town of single-family colonials, antique Main Street houses and businesses along Routes 20 and 9.',
  intro: [
    'Northborough is a single-family town. Public sources put the median house between 1968 and 1975, about three in four housing units are detached homes, and the oldest buildings date to the 1700s. The Assabet River runs through, Routes 20 and 9 cross, and the winters are hard on anything outdoors.',
    'This page is the starting point. It explains what shapes painting here and points to the four services in detail: interior, exterior, cabinet refinishing and commercial work.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A Town That Spans Three Centuries of Building',
      paragraphs: [
        'Along Main Street and around Meeting House Common you find antique houses, some from the 1700s. The town created the Meeting House Common Historic District in 1973 for nine properties on Whitney, Church and Pleasant streets, and has surveyed its older buildings in a formal historic inventory. If your home is an older one, ask the town whether any review applies before you change exterior colors.',
        'Elsewhere the housing is later: the colonials, capes, ranches and splits of the postwar decades, then the larger colonials of the 1980s and 1990s. That variety is why no two Northborough paint jobs begin the same way.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Services, Four Different Questions',
      items: [
        { title: 'Walls, casings and ceilings indoors', text: 'Plaster or drywall, lead-safe prep in older homes, and sheen choices for trim, halls and kitchens.' },
        { title: 'Siding, shade and sun', text: 'Mildew in the shade, chalk in the sun and rot at the bottom of the wall before any coat goes on.' },
        { title: 'Cabinet boxes and doors', text: 'Sound oak and maple boxes with tired finishes, and the line between refinishing and replacing.' },
        { title: 'Offices, shops and flex space', text: 'Phasing the work around staff and customers in strips, offices and light-industrial space.' },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Matching the Work to the Calendar',
      items: [
        { title: 'Northborough spring prep', text: 'Washing, repairs and indoor projects, with exterior painting starting once nights stay above freezing.' },
        { title: 'Northborough summer exteriors', text: 'Prime exterior time, working around heat on south and west walls.' },
        { title: 'Northborough fall exteriors', text: 'A steady window for exteriors, then kitchens and living rooms before the holidays.' },
        { title: 'Northborough winter interiors', text: 'Interiors, cabinet refinishing and commercial work scheduled in slow periods.' },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Request an Estimate',
      items: [
        'Know roughly when your house was built, since pre-1978 homes need lead-safe handling.',
        'Photograph problem areas: peeling, stains, soft wood or cracked plaster.',
        'Decide which services belong together, such as walls plus kitchen cabinets.',
        'Check any homeowners association or local rules if you are changing exterior colors.',
        'For a business, list hours, delivery times and areas that must stay open.',
      ],
    },
    {
      kind: 'prose',
      heading: 'What Weather Does to Paint in Central Massachusetts',
      paragraphs: [
        'Repeated freeze and thaw opens joints, lifts paint at the bottom of walls and widens cracks. Shaded lots grow mildew that runs through weathered coatings, while exposed hilltops take wind-driven rain. A good paint plan accounts for both, which is why the surface prep takes as long as the painting.',
        'Wooded lots add a second effect. Pollen, needles and leaf litter sit on horizontal trim and window sills, holding moisture against the wood. Clearing them regularly is the cheapest way to extend any paint job.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From Online Form to Final Walkthrough in Northborough',
      steps: [
        { title: 'Send the form', desc: 'Describe the rooms, the house age and what bothers you, and attach photos if you have them.' },
        { title: 'Walk the property', desc: 'A walkthrough confirms the scope, condition and any repairs.' },
        { title: 'Agree the plan in writing', desc: 'Surfaces, prep, coats, schedule and cleanup should all be spelled out.' },
        { title: 'Prepare, then paint', desc: 'Prep is where lasting results come from.' },
        { title: 'Final walkthrough', desc: 'Check the finished work together before the job closes.' },
      ],
    },
  ],
  faqs: [
    {
      q: 'What kinds of homes are most common in Northborough?',
      a: 'Public data suggests mostly single-family houses built from the late 1960s onward, with some antique colonials near Main Street. Every age has its own paint concerns.',
    },
    {
      q: 'Does Northborough have a historic district I should know about?',
      a: 'The town created the Meeting House Common Historic District in 1973 for nine properties on Whitney, Church and Pleasant streets. Check with the town before changing exteriors in or near it.',
    },
    {
      q: 'How do I request painting work in Northborough?',
      a: 'Use the free estimate form on the site. It lets you describe the project, and there is also chat on the site for quick questions.',
    },
    {
      q: 'Can one Northborough visit cover both inside and outside work?',
      a: 'Many owners do, since scheduling is simpler. Discuss the sequence during the estimate so the work is phased sensibly.',
    },
    {
      q: 'Is there help with deciding between painting and replacing something?',
      a: 'Yes, the estimate walkthrough covers that. Cabinets, trim and siding each have clear signs for when refinishing stops making sense.',
    },
  ],
  links: [
    { label: 'interior painting in Northborough', href: '/northborough/interior-painting', note: 'Rooms, trim, ceilings and lead-safe prep.' },
    { label: 'exterior painting in Northborough', href: '/northborough/exterior-painting', note: 'Siding, trim and the weather window.' },
    { label: 'cabinet refinishing in Northborough', href: '/northborough/cabinet-refinishing', note: 'Refinish or replace decisions.' },
    { label: 'commercial painting in Northborough', href: '/northborough/commercial-painting', note: 'Offices, retail and flex space.' },
    { label: 'request a free estimate', href: '/contact', note: 'Online form, no obligation.' },
  ],
};
