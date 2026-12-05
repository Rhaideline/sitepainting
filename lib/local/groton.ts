import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * GROTON, MA.
 *
 * Sources actually opened:
 *  - grotonma.gov Historic Districts Commission page (Groton Center Historic
 *    District, formed 1964 and enlarged 1965; reviews applications for building
 *    and renovation in the District; jurisdiction covers any change in a facade
 *    visible from the District). The page says nothing about paint color or
 *    repainting exemptions, so the text below does not either.
 *  - epa.gov/lead/renovation-repair-and-painting-program (RRP rule).
 * Search-result facts only (not opened): median year built reported as 1984 to
 * 1986 by Homes.com and street-data sources, with street medians from 1890 to
 * 2015; West Groton sits in the V formed by the Nashua and Squannacook rivers;
 * Massachusetts Historical Commission describes the Nashua River valley with
 * numerous ponds. ecode360 bylaw text returned 403 and was not read.
 */

const GROTON_HDC: PermitFact = {
  authority: 'Groton Historic Districts Commission',
  sourceUrl: 'https://www.grotonma.gov/government/boards-and-committees/historic-districts-commission/',
  sourceLabel: 'grotonma.gov: Historic Districts Commission',
  rules: [
    'The Commission reviews, for appropriateness, all applications for building and renovation in the Groton Center Historic District.',
    'Its jurisdiction includes any change in a facade that can be seen from the District.',
    'The district was formed in 1964 after an older Main Street building was demolished, and it was enlarged in 1965.',
    'The town posts a Certificate of Appropriateness application form on the Commission page, so ask the Commission whether a planned exterior change at your address needs one.',
    'The page does not say how paint color is treated, so confirm that point with the Commission before choosing exterior colors for a house or storefront near Main Street.',
  ],
};


const GROTON_HDC_STORE: PermitFact = {
  authority: 'Groton Historic Districts Commission',
  sourceUrl: 'https://www.grotonma.gov/government/boards-and-committees/historic-districts-commission/',
  sourceLabel: 'grotonma.gov: Historic Districts Commission',
  rules: [
    'Members of the town-appointed Commission look over applications to build or renovate inside the Groton Center Historic District.',
    'A business owner should know that the Commission’s reach extends to facade changes visible from the district, which can include a repainted shopfront.',
    'Groton’s page offers a Certificate of Appropriateness application form for owners who need to file.',
    'Nothing on the page addresses paint color or repainting, so a tenant or landlord should ask the Commission directly before committing to a new color scheme.',
  ],
};

const GROTON_HDC_HUB: PermitFact = {
  authority: 'Groton Historic Districts Commission',
  sourceUrl: 'https://www.grotonma.gov/government/boards-and-committees/historic-districts-commission/',
  sourceLabel: 'grotonma.gov: Historic Districts Commission',
  rules: [
    'Groton set up its historic district in 1964, after a building on Main Street was torn down and replaced, and widened it in 1965.',
    'Applications for building and renovation inside the district go to the Historic Districts Commission for review.',
    'If your property is outside the district, this review does not apply to your painting work.',
  ],
};

const GROTON_HDC_HOUSE: PermitFact = {
  authority: 'Groton Historic Districts Commission',
  sourceUrl: 'https://www.grotonma.gov/government/boards-and-committees/historic-districts-commission/',
  sourceLabel: 'grotonma.gov: Historic Districts Commission',
  rules: [
    'The Commission’s page says it reviews building and renovation applications in the Groton Center Historic District, for appropriateness.',
    'Homeowners should note the wording that jurisdiction covers a change to any facade that can be seen from the district.',
    'The page links a Certificate of Appropriateness form but does not say whether repainting alone needs one, and it is silent on color.',
    'Before ordering paint for a house on Main Street or close to it, ask the Commission how your address is treated.',
  ],
};
const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Lead RRP Program',
  rules: [
    'The RRP Rule requires firms paid to disturb painted surfaces in homes, childcare facilities and preschools built before 1978 to be certified, with trained workers on the job.',
    'The rule generally does not apply to homeowners working on their own home, but it does apply if you rent out part of the house, run a childcare center there or flip it for profit.',
    'EPA lists Massachusetts among the states authorized to run their own RRP program, so state requirements apply as well.',
  ],
};

export const grotonProfile: CityProfile = {
  slug: 'groton',
  county: 'Middlesex County',
  zips: ['01450'],
  areas: ['Groton Center', 'West Groton'],
  housing:
    'Published estimates put the median Groton home in the mid-1980s, but street-level data runs from 1890 to 2015, which is the real picture: late-twentieth-century colonials and capes on newer roads, with farmhouses, antiques and village houses on the old roads around Groton Center and West Groton.',
  ground:
    'Groton lies in the Nashua River valley with numerous ponds and fords. West Groton sits in the V between the Nashua and Squannacook rivers. Low, damp lots hold shade and moisture on siding; open hilltop and farm lots take wind and full sun.',
  landmarks: [
    'Groton Center Historic District (Main Street)',
    'Groton School',
    'Nashua River',
    'Squannacook River',
    'West Groton village',
  ],
  roads: ['Route 111', 'Route 119', 'Route 225', 'Route 40', 'Main Street'],
  permits: [GROTON_HDC, EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'groton/interior-painting',
  title: 'Interior Painting in Groton, MA: Antiques to 1980s Colonials',
  description:
    'Interior painting for Groton, MA homes: plaster in old farmhouses, tall foyers in 1980s colonials, trim and lead-safe prep. Request a free estimate online.',
  h1: 'Interior Painting for Groton, Massachusetts Homes',
  lede:
    'Walls, ceilings, trim and stairwells painted to suit a Groton house, whether it is an antique near Main Street or a two-story colonial from the 1980s.',
  intro: [
    'Groton does not have one kind of house. Published estimates put the median home in the mid-1980s, yet street-level data runs from 1890 all the way to 2015. In practice that means a single street can hold a plaster-walled farmhouse and a drywall colonial with a two-story foyer. The same gallon of paint behaves very differently in each, and a fair estimate starts from knowing which one you own.',
    'This page covers inside work only: rooms, ceilings, trim, doors and stairs. It explains where prep time goes in each Groton house type, what the lead-safe rules mean for older homes and what to have ready before you send in the estimate form on this site.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Two Eras Under One Groton Roof Line',
      paragraphs: [
        'Around Groton Center and West Groton you find houses that were built long before drywall. Their walls are plaster over wood lath, ceilings sag a little, corners are not square and the trim has been painted so many times that the profiles have softened. Painting these rooms is mostly repair work: stabilizing cracks, scraping loose layers and priming so the new coat holds to a surface that has seen a century of heating seasons.',
        'The larger share of Groton housing went up in the decades after 1960. Those colonials, capes and contemporaries have drywall walls, builder-grade flat paint and big spaces that are quick to roll but hard to reach: cathedral ceilings, open stairwells and foyers where a ladder is not enough and scaffolding or a tall extension setup is needed.',
        'Neither type is better or worse to paint. They simply spend the budget in different places. The antique spends it on preparation. The colonial spends it on access and on getting a clean, even finish over very large wall areas where every roller mark shows in afternoon light.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Room-by-Room Notes to Gather Before You Request an Estimate',
      intro: 'A few observations from you make the estimate much closer to the final scope.',
      items: [
        'Which rooms are included, and do you want ceilings, closets and trim painted or walls only?',
        'Is there a two-story foyer, vaulted ceiling or open stairwell that needs scaffold-height access?',
        'Do any walls have cracks that return every winter, or stains below a window or bathroom?',
        'Is any wallpaper still up, and has anyone tried to remove it before?',
        'Was the house built before 1978, and is the trim painted in thick, glossy layers?',
        'Will furniture stay in the room, or can it be moved out before the first day?',
        'Do pets, small children or someone with breathing sensitivities live in the house?',
        'Do you already have colors in mind, or do you want sample swatches on the wall first?',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Painting Rules for a Pre-1978 Groton Interior',
      intro:
        'Many of Groton’s older farmhouses and village houses fall under this rule. It applies to the firm you hire, and it affects how rooms are sealed off and cleaned.',
      permit: EPA_RRP,
    },
    {
      kind: 'steps',
      heading: 'What Happens Inside Before the First Coat Goes On',
      intro: 'In most Groton homes the finish coat is the shortest part of the job.',
      steps: [
        {
          title: 'Walk through with the light on',
          desc: 'Cracks, stains, tape seams and loose trim are marked room by room, in daylight, so the written scope matches what you will see afterward.',
        },
        {
          title: 'Seal off the work area',
          desc: 'Floors are covered, furniture is moved to the center and covered, and vents and switch plates come off. In pre-1978 rooms, containment goes up before any scraping or sanding.',
        },
        {
          title: 'Stabilize plaster, patch drywall',
          desc: 'Old plaster cracks are opened, filled and taped where needed. Drywall dents and nail pops are filled and sanded flush, then checked with a raking light from a window.',
        },
        {
          title: 'Spot-prime and full-prime where the surface changes',
          desc: 'Stains and patches get a blocking primer. Bare plaster and glossy trim get a bonding primer so the new coat does not peel off in a few seasons.',
        },
        {
          title: 'Cut in ceilings, then walls, then trim',
          desc: 'Working top to bottom keeps drips off finished work. Two finish coats are common wherever the color is changing a lot.',
        },
        {
          title: 'Final walk and touch-ups',
          desc: 'The rooms are checked once in daylight and once with lamps on, because each shows different flaws, and marked touch-ups are done before furniture returns.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Details That Show Up in Groton Foyers, Stairs and Great Rooms',
      intro: 'These are the spots people photograph, and the spots that take planning.',
      items: [
        {
          title: 'Two-story entry walls',
          text: 'The wall above a staircase landing can be fifteen feet or more from the floor. Safe access is arranged first, because rushed work high on the wall shows lap marks at eye level from below.',
        },
        {
          title: 'Open-plan color breaks',
          text: 'Many newer colonials flow from kitchen to family room to hall with no door between. A color change needs a clean break point, such as an inside corner, or it reads as a mistake.',
        },
        {
          title: 'Deep window casings in farmhouses',
          text: 'Old windows sit in deep wood casings with sills that have collected condensation for decades. Soft or checked wood is repaired and primed before any gloss goes on.',
        },
        {
          title: 'Lower-level and back-entry walls',
          text: 'Lower-level walls near the foundation can hold dampness in a valley town. Any stain or powdery white residue is addressed before paint, because a coat over moisture will blister.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Choosing Sheens for the Rooms of a New England House',
      intro: 'Sheen changes how a wall looks in side light and how it wipes clean.',
      columns: ['Room or surface', 'Sheen that usually works', 'Why it fits'],
      rows: [
        ['Ceilings', 'Flat', 'Hides roller and patch texture across a wide overhead surface.'],
        ['Living rooms, bedrooms', 'Matte or eggshell', 'Soft look that forgives imperfect plaster or drywall.'],
        ['Kitchens, bathrooms, mudrooms', 'Satin', 'Handles steam, splashes and repeated wiping.'],
        ['Trim, doors, stair rails', 'Semi-gloss', 'Hard, cleanable surface that takes hands, boots and bags.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Interior Work Around a Groton Year',
      items: [
        {
          title: 'Months with the furnace running',
          text: 'Closed windows and dry heat make walls dry fast but limit ventilation. Low-odor products and a plan for airing out rooms become more important.',
        },
        {
          title: 'Spring mud and humidity',
          text: 'Wet spring air slows drying in lower-level rooms. Plan basements and mudrooms for a dry stretch.',
        },
        {
          title: 'Summer open-window weeks',
          text: 'Easy ventilation, but high humidity on some days can lengthen recoat times, especially for trim enamel.',
        },
        {
          title: 'Fall, before holiday hosting',
          text: 'Many Groton households repaint before guests arrive. Booking early in the fall avoids a rush against that date.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'My Groton farmhouse has plaster walls with hairline cracks. Will they come back after painting?',
      a: 'Some may. Hairline cracks in old plaster usually follow seasonal movement in the house frame. Proper repair means opening the crack, filling it and sometimes bridging it with mesh or tape, which makes a return less likely but cannot stop a house from moving. A painter should tell you which cracks are cosmetic and which look structural.',
    },
    {
      q: 'Does the lead paint rule affect me if I paint my own Groton house?',
      a: 'The EPA RRP rule generally does not cover homeowners working on their own home. It does apply to paid firms working in pre-1978 houses, and to owners who rent out part of the home, run a childcare there or flip the property. If you hire a painter for an older house, ask about lead-safe work practices.',
    },
    {
      q: 'How do you paint a two-story foyer without leaving ladder marks or lap lines?',
      a: 'It starts with access: scaffolding or a properly rated platform so the painter can work a whole wall in one wet pass. Lap lines come from stopping and restarting on a partly dry edge, so the wall is cut in and rolled in continuous sections from top to bottom.',
    },
    {
      q: 'Can I stay in the house while rooms are being painted?',
      a: 'Most people do. Work is usually done room by room, with doors closed or plastic hung so dust and odor stay contained. Low-odor products and open windows help. If anyone in the household is sensitive to fumes, say so on the estimate form so the plan can account for it.',
    },
    {
      q: 'What is the right way to cover a dark accent wall in a Groton living room?',
      a: 'Dark colors usually need a tinted or high-hiding primer before the new color goes on, then two finish coats. Skipping the primer tends to leave the old shade showing through at the edges and in raking light.',
    },
  ],
  links: [
    {
      label: 'Exterior painting for Groton homes',
      href: '/groton/exterior-painting',
      note: 'The outside of the house, including siding, trim and season windows.',
    },
    {
      label: 'Cabinet refinishing in Groton',
      href: '/groton/cabinet-refinishing',
      note: 'Often done alongside kitchen walls and trim.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A plain-language guide for pre-1978 houses.',
    },
    {
      label: 'Painting services across Groton',
      href: '/groton',
      note: 'The town overview with all four services.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'groton/exterior-painting',
  title: 'Exterior House Painting in Groton, MA',
  description:
    'Exterior painting in Groton, MA: wood siding, trim and farmhouse exteriors in the Nashua River valley, with freeze-thaw prep and season timing explained.',
  h1: 'Exterior Painting for Groton, Massachusetts Houses',
  lede:
    'Siding, trim, doors and porches painted for a town of river-valley dampness, open hilltop wind and long New England winters.',
  intro: [
    'Groton sits in the Nashua River valley, with ponds, fords and, in West Groton, a village tucked into the V between the Nashua and Squannacook rivers. For a house, that geography means moisture. Shaded, low lots hold damp air against siding, while open farm and hilltop lots take direct sun and wind. The same paint can last noticeably longer on one wall than another on the same house.',
    'Housing here is a mix of old and newer. Published estimates put the median home in the mid-1980s, but street-level data stretches from 1890 to 2015. An antique with wood clapboards needs very different care than a 1980s colonial with cedar or vinyl, and this page is about reading the exterior you actually have.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'The Groton Painting Calendar, Outside',
      intro: 'Exterior paint needs dry surfaces and moderate temperatures, which narrows the usable months.',
      items: [
        {
          title: 'Thaw weeks: inspect first',
          text: 'Good for inspection, not painting. Walk the house, note peeling and soft wood, and book repairs while the schedule is open.',
        },
        {
          title: 'The May and June stretch',
          text: 'Nights are warming and surfaces dry out. This is a strong window, though a stretch of wet weather can push a job back.',
        },
        {
          title: 'Summer, July and August',
          text: 'Long days help, but surfaces in full sun can get too hot, so crews often follow the shade around the house through the day.',
        },
        {
          title: 'Crisp September and early October',
          text: 'Dry air and cool mornings suit most products. Check labels for minimum temperatures, as late-October nights can fall below them.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'What the Nashua Valley Does to a House Exterior',
      intro: 'Four patterns to look for on a Groton house.',
      items: [
        {
          title: 'Algae film on shaded walls',
          text: 'Shaded walls near ponds or woods grow mildew and algae. It has to be washed and treated before painting, or it grows back through the new coat.',
        },
        {
          title: 'Paint lifting along the lowest boards',
          text: 'Siding near the ground picks up splash and snow melt. Where it peels, the cause is often grading, a clogged gutter or a leaky downspout rather than the paint itself.',
        },
        {
          title: 'Checking on the sunny face',
          text: 'West and south walls on open lots take the most heat and UV. Hairline cracks across the grain let water into the wood if left alone.',
        },
        {
          title: 'Split caulk around Groton windows',
          text: 'Freeze-thaw cycles stretch and split joints around windows, doors and corner boards. Replacing caulk before painting keeps water out of the wood behind it.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found on Groton Houses and How to Prepare Them',
      intro: 'Prep depends more on the siding than on the color.',
      columns: ['Siding', 'Where you see it', 'Prep that matters'],
      rows: [
        [
          'Old-growth wood clapboards',
          'Antiques and farmhouses on the older roads',
          'Careful scraping, spot priming bare wood and replacing only rotted boards; sanding old paint may require lead-safe methods.',
        ],
        [
          'Cedar shingles and shakes',
          'Capes and some contemporaries',
          'Cleaning, then stain or paint worked into the grain; heavy coats can clog the gaps between shingles.',
        ],
        [
          'Smooth fiber-cement or composite boards',
          'Newer and renovated houses',
          'Wash, check caulk and joints, then prime any cut edges and repaint with a paint rated for the surface.',
        ],
        [
          'Vinyl siding',
          'Many 1980s and 1990s colonials',
          'Usually left alone; if painted, a vinyl-safe color is needed, because dark colors can cause warping.',
        ],
      ],
    },
    {
      kind: 'permit',
      heading: 'Houses Near Groton Center and the Historic District',
      intro:
        'Most Groton houses are outside any review, but those on or near Main Street may be inside the Groton Center Historic District. Check this first, before ordering materials or choosing a new color.',
      permit: GROTON_HDC_HOUSE,
    },
    {
      kind: 'steps',
      heading: 'How an Exterior Repaint Is Sequenced',
      steps: [
        {
          title: 'Inspect, photograph and list repairs',
          desc: 'Rotted trim, loose boards, failed caulk and peeling zones are marked on the house and written up before anything is washed.',
        },
        {
          title: 'Wash and let it dry',
          desc: 'Dirt, mildew and chalky residue come off with a controlled wash, then the walls dry, often a full day or more, before any coating.',
        },
        {
          title: 'Scrape, sand and repair',
          desc: 'Loose paint comes off, bare wood is spot-primed and rotted sections are replaced. On pre-1978 houses, this step follows lead-safe practices.',
        },
        {
          title: 'Prime and caulk',
          desc: 'Bare wood and patches get primer, then joints are caulked with a flexible exterior product that moves with seasonal expansion.',
        },
        {
          title: 'Two finish coats, trim last',
          desc: 'Body color goes on in sections following the sun, followed by trim, doors and shutters so edges stay crisp.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Walk the Outside of Your House With This List',
      items: [
        'Press a screwdriver into window sills and corner boards; soft wood means rot, not just paint failure.',
        'Look for paint peeling in sheets, which usually signals moisture behind it.',
        'Check the lowest course of siding near the ground and under downspouts.',
        'Look at caulk lines around windows and doors for splits and gaps.',
        'Note which sides of the house get the least sun and the most green growth.',
        'Check porch floors and railings, where water sits on horizontal surfaces.',
        'Ask whether any of the house predates 1978, and tell the painter before work starts.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What is the best time of year to paint a house exterior in Groton?',
      a: 'Late spring and early fall tend to give the steadiest conditions: dry surfaces, moderate temperatures and cool nights. Summer works too, but crews often avoid painting walls in direct midday sun. Always check the paint label for minimum surface and air temperatures.',
    },
    {
      q: 'Is my Groton house in the Historic District, and does that change what I can paint?',
      a: 'The Groton Center Historic District is administered by the Historic Districts Commission, which reviews building and renovation applications and facade changes visible from the district. The town page does not say how paint color is handled, so ask the Commission about your address before choosing exterior colors.',
    },
    {
      q: 'What makes the shaded wall of a Groton house go green each summer?',
      a: 'Shade and moisture let algae and mildew grow. Trees, ponds and low ground in a river valley make this common. Washing with a cleaner before painting, trimming back branches and improving airflow around the wall all help slow regrowth.',
    },
    {
      q: 'Can I paint over vinyl siding on my 1980s colonial?',
      a: 'It can be painted, but color choice matters. Dark colors absorb heat and can warp vinyl, so a paint made for vinyl and a color of similar lightness to the original is usually advised. Many owners decide the siding is fine as is and paint only trim and doors.',
    },
    {
      q: 'How do I know if peeling paint means rot underneath?',
      a: 'Probe the wood with a screwdriver. If it sinks in or crumbles, the wood is rotted and needs replacement or repair before paint. If it is firm, the problem may be old paint failing from moisture or poor prep, which scraping and priming can fix.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Groton',
      href: '/groton/interior-painting',
      note: 'Rooms, trim and stairs inside the same house.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How paint types hold up to freeze-thaw and humidity.',
    },
    {
      label: 'Exterior painting in Hudson, MA',
      href: '/hudson/exterior-painting',
      note: 'A nearby town with a different housing mix.',
    },
    {
      label: 'Groton painting overview',
      href: '/groton',
      note: 'All four services for Groton in one place.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'groton/cabinet-refinishing',
  title: 'Cabinet Refinishing in Groton, MA: Kitchens and Baths',
  description:
    'Cabinet refinishing in Groton, MA: how to judge 1980s oak, farmhouse kitchens and bath vanities, and when refinishing makes more sense than replacing.',
  h1: 'Cabinet Refinishing for Groton Kitchens',
  lede:
    'Kitchen and bath cabinets sprayed or brushed in a hard finish, matched to the layout and age of your Groton home.',
  intro: [
    'Many Groton kitchens are from the colonial building wave of the 1980s and 1990s, and the cabinets in them are often solid oak or oak veneer with a honey-colored finish that has yellowed. Others are farmhouse kitchens that were fitted with cabinets in different decades and never quite matched. In both cases, the boxes are usually solid and the doors are what feel dated.',
    'That is the case for refinishing: keeping the cabinet frames you have and replacing the look. This page explains how to judge your cabinets, what the work involves and what to ask before agreeing to it.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Three Ways to Update Groton Cabinets Compared',
      intro: 'No option is always right. It depends on the boxes, the layout and what bothers you.',
      columns: ['Option', 'What changes', 'Best when', 'Watch out for'],
      rows: [
        [
          'Refinish',
          'Doors, drawer fronts and frames are cleaned, primed and painted or sprayed.',
          'Boxes are sturdy and the layout works.',
          'Soft particleboard or swollen edges will not hold a new finish well.',
        ],
        [
          'Reface',
          'New door fronts and veneer over existing frames.',
          'You want a different door style, not just a color.',
          'Adds cost and still keeps the original layout.',
        ],
        [
          'Replace',
          'New boxes, new layout.',
          'Layout is wrong, boxes are damaged or you are renovating the whole room.',
          'Higher cost and longer disruption.',
        ],
      ],
    },
    {
      kind: 'cards',
      heading: 'Cabinets You Will Find in Groton Kitchens',
      intro: 'Each era brings its own challenge for a good finish.',
      items: [
        {
          title: 'Open-grain oak from the 1980s',
          text: 'Oak has deep grain that shows through paint as texture. Filling the grain gives a smooth modern look; leaving it gives a rustic one. Decide before work starts.',
        },
        {
          title: 'Peeling thermofoil and laminate fronts',
          text: 'These are harder to bond to. If edges are peeling, the doors may be better replaced, with the existing frames refinished to match.',
        },
        {
          title: 'Farmhouse and mixed-age cabinets',
          text: 'Antique kitchens often have some built-ins that are original and some that were added later. Refinishing can pull them into a single color.',
        },
        {
          title: 'Bath vanities in older houses',
          text: 'Vanities take steam and splashes. A moisture-resistant finish and sealed edges matter more here than in the kitchen.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'What Refinishing Cabinets Involves, Start to Finish',
      steps: [
        {
          title: 'Number, remove and label',
          desc: 'Doors and drawer fronts come off, hardware is bagged by cabinet and each piece is numbered so it returns to the same opening.',
        },
        {
          title: 'Degrease and clean',
          desc: 'Kitchen cabinets carry years of cooking grease that blocks adhesion. A degreaser and a rinse come before any sanding.',
        },
        {
          title: 'Repair and fill',
          desc: 'Dents, old hinge holes and open grain are filled where a smooth finish is wanted, then sanded.',
        },
        {
          title: 'Prime with a bonding primer',
          desc: 'A bonding primer gives grip on glossy or slick surfaces, which is what most old cabinet finishes are.',
        },
        {
          title: 'Apply finish coats with sanding between',
          desc: 'Thin coats of a hard cabinet-grade enamel are applied, with light sanding between them, and left to cure before reinstall.',
        },
        {
          title: 'Rehang, adjust and check',
          desc: 'Doors are rehung, hinges adjusted so gaps are even, and hardware is replaced or reused according to your choice.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'The Cure Time Question in a Working Kitchen',
      paragraphs: [
        'A cabinet finish can feel dry to the touch long before it is hard. Paint on cabinets has to survive hundreds of door slams, wet sponges and bumped pans, so the cure time matters as much as the dry time. Ask what products will be used and how long the surfaces should be handled gently afterward.',
        'In a Groton household with a daily cooking routine, this is the part to plan for. Many people set up a temporary kitchen for the work and for a short period after, keeping heavy use of the cabinets light until the finish has hardened.',
        'Humidity matters too. On very damp days, finishes dry and level more slowly, so the schedule for a kitchen in a low, valley-side house may need a little more room than one on a dry ridge.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Ask Any Cabinet Painter Before You Agree',
      items: [
        'Will doors and drawers be removed and finished off the cabinet, or painted in place?',
        'What primer and finish products will be used, and are they made for cabinets?',
        'How will the grain on my oak cabinets be handled: filled or left visible?',
        'What does the schedule look like, and when can I use the kitchen normally again?',
        'How are the inside faces of the doors and the cabinet interiors treated?',
        'Will hinges and hardware be reused, replaced or reinstalled by the painter?',
        'What counts as normal wear on the new finish, and what should I avoid cleaning with?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Seasonal Conditions That Affect Cabinet Finishes',
      items: [
        {
          title: 'Heating season dryness',
          text: 'Indoor air is dry in winter, which helps finishes dry, but it can also make wood parts shrink, opening small gaps at joints.',
        },
        {
          title: 'Humid summer days',
          text: 'Moisture slows leveling and curing. Running air conditioning or a dehumidifier during the job can help the finish settle.',
        },
        {
          title: 'Spring and fall transitions',
          text: 'Moderate humidity makes these good times for the work, and open windows let fumes leave the house.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can honey oak cabinets from a 1980s Groton colonial be painted white?',
      a: 'Yes. Oak has open grain that shows through paint, so the choice is between filling the grain for a smooth look or leaving some texture. Bonding primer and a cabinet-grade enamel are generally used. Tannins in oak can bleed through, so a stain-blocking primer is often needed.',
    },
    {
      q: 'My Groton kitchen boxes look fine but the doors are tired. Is refinishing the sensible route?',
      a: 'If the boxes are solid, drawers slide and the layout works for you, refinishing is usually reasonable. If the boxes are swollen from water, the layout is wrong or the doors are peeling thermofoil, replacement of parts or the whole kitchen may make more sense.',
    },
    {
      q: 'Is a refinished cabinet finish likely to nick at the edges?',
      a: 'Any painted surface can chip with hard impact, especially at edges and around handles. A good prep, a quality bonding primer and a hard cabinet enamel reduce the risk, and a cure period before heavy use helps. Touch-up is possible later.',
    },
    {
      q: 'Does a bath vanity in an older Groton house get the same treatment as the kitchen?',
      a: 'Yes. They are usually simpler than kitchens, but moisture is the concern. Edges and bottoms should be sealed well and a moisture-tolerant finish chosen, and exhaust fans should be working to keep humidity down.',
    },
    {
      q: 'Do I need to empty all the cabinets for refinishing?',
      a: 'Usually the doors and drawer fronts are removed and finished elsewhere, and the frames are finished in place, so contents need to be moved away from the work area. Clearing them out makes the job cleaner and faster.',
    },
  ],
  links: [
    {
      label: 'Cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A fuller look at the refinish-or-replace decision.',
    },
    {
      label: 'Interior painting in Groton',
      href: '/groton/interior-painting',
      note: 'Kitchen walls, ceilings and trim to go with the cabinets.',
    },
    {
      label: 'Paint finishes and textures guide',
      href: '/blog/paint-finishes-textures-guide',
      note: 'How sheen choices look and wear.',
    },
    {
      label: 'Groton painting overview',
      href: '/groton',
      note: 'All four services for Groton.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'groton/commercial-painting',
  title: 'Commercial Painting in Groton, MA: Shops and Offices',
  description:
    'Commercial painting in Groton, MA: storefronts near Groton Center, offices and schools, with after-hours scheduling and historic district checks.',
  h1: 'Commercial Painting for Groton Businesses',
  lede:
    'Storefronts, offices, studios and institutional spaces painted around opening hours, with exterior work planned for the Main Street setting.',
  intro: [
    'Groton is a small town, and its commercial life is concentrated around Groton Center, where several state routes meet along Main Street. Shops, restaurants and offices there often sit in older buildings with painted wood fronts, awnings and signs that face foot traffic and a historic streetscape.',
    'Away from the center, Groton also has schools, offices and service businesses along the main roads. Whatever the building type, a commercial paint job here has the same constraint: the business has to keep operating. This page covers how that is planned and what to ask for.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting a Business That Keeps Its Doors Open',
      paragraphs: [
        'In a town the size of Groton, a business that closes for a week can lose customers who do not come back. That is why commercial painting here is mostly about scheduling. Interior work often happens before opening, after closing or on the quiet days of a week, with areas sectioned off and the rest of the space kept usable.',
        'Staging helps. A restaurant might be painted in two sections, one dining area at a time. An office can be done floor by floor or suite by suite, with furniture moved on a set schedule. A shop can be painted in the early morning, with display cases covered and aisles reopened by the start of the day.',
        'Odor and drying time matter as well. Low-odor, quick-drying products are common choices in occupied spaces, and ventilation is planned in advance rather than improvised.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Storefronts and the Groton Center Historic District',
      intro:
        'A business on or near Main Street may be inside the district. Exterior changes to a facade there can need approval, so check before you commit to a design.',
      permit: GROTON_HDC_STORE,
    },
    {
      kind: 'cards',
      heading: 'Building Types Found Around Groton',
      intro: 'Each type calls for a different approach.',
      items: [
        {
          title: 'Painted wood fronts facing Main Street',
          text: 'Painted wood facades, trim and doors take weather and foot traffic. They often need repair work and careful color decisions before the first coat.',
        },
        {
          title: 'Quiet office suites',
          text: 'Quiet interiors with carpet, glass and furniture that must be protected and moved. After-hours work is usual.',
        },
        {
          title: 'School and institutional spaces',
          text: 'Corridors, classrooms and gyms are often painted during breaks. Durable, washable finishes are favored for high-contact walls.',
        },
        {
          title: 'Dining rooms and prep kitchens',
          text: 'Kitchens need washable, moisture-tolerant finishes. Dining rooms need color that works under their lighting.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Planning a Commercial Job Around Business Hours',
      steps: [
        {
          title: 'Walk the site with the person who runs it',
          desc: 'Opening hours, deliveries, busy days and areas that cannot close are noted so the plan fits how the business actually operates.',
        },
        {
          title: 'Divide the space into zones',
          desc: 'Rooms or sections are scheduled one at a time, with barriers and signage so customers and staff know where to go.',
        },
        {
          title: 'Protect fixtures and equipment',
          desc: 'Counters, shelves, electronics and floors are covered, and anything movable is shifted out of the zone before work begins.',
        },
        {
          title: 'Paint in the agreed window',
          desc: 'Work happens in the planned hours, with ventilation running and wet-paint signs placed where people will pass.',
        },
        {
          title: 'Clear, clean and reopen the zone',
          desc: 'The area is cleaned and handed back before opening, then the crew moves to the next zone.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Matching the Coating to the Groton Commercial Surface',
      columns: ['Surface', 'Typical choice', 'Reason'],
      rows: [
        ['Office walls', 'Low-odor eggshell or matte', 'Quick return to use and a soft look under overhead lighting.'],
        ['Corridors and restrooms', 'Satin or semi-gloss', 'Stands up to scuffs and cleaning.'],
        ['Metal doors and frames', 'Metal-rated enamel', 'Bonds to metal and resists chipping.'],
        ['Exterior wood storefronts', 'Exterior acrylic with primed repairs', 'Holds up to freeze-thaw and sun.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'What a Groton Business Owner Should Settle Before Work Starts',
      items: [
        'Which hours the space can be worked in, and whether any area must stay open.',
        'Whether the building is inside the Groton Center Historic District or leased from a landlord who has rules.',
        'Who approves colors, and whether brand colors need matching.',
        'How odor will be controlled for staff and customers.',
        'What needs to be moved, and who moves it.',
        'How signage, awnings and fixtures will be protected or taken down.',
        'What the plan is if work runs past the agreed window.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Groton shop be painted without closing?',
      a: 'Often, yes, by working in zones, in early morning or after-hours windows, and using low-odor products. Some spaces still need a short closure for ceilings or floors. The right plan depends on the layout and the business.',
    },
    {
      q: 'Does the Historic Districts Commission need to approve a storefront repaint?',
      a: 'The Commission reviews applications for building and renovation in the Groton Center Historic District, and its jurisdiction includes changes to a facade visible from the district. The town page does not specify how paint color is handled, so contact the Commission about your address first.',
    },
    {
      q: 'What finish should I use for a busy office corridor?',
      a: 'Satin or semi-gloss is common because it wipes clean and resists scuffs. Matte hides wall flaws but marks more easily, so it suits quieter spaces better.',
    },
    {
      q: 'How do landlords and tenants usually split painting responsibilities?',
      a: 'It depends on the lease. Some leases require the tenant to return walls to a neutral color at move-out, others leave painting to the landlord. Read the lease and ask the landlord in writing before choosing colors.',
    },
    {
      q: 'Can school or institutional spaces be painted during breaks?',
      a: 'Yes, many are scheduled for summer or vacation weeks when rooms are empty. That requires early planning, since materials, access and ventilation need to be arranged before the break begins.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning, scheduling and finish choices in more detail.',
    },
    {
      label: 'Exterior painting in Groton',
      href: '/groton/exterior-painting',
      note: 'Siding and trim work for houses and small buildings.',
    },
    {
      label: 'Commercial painting in Marlborough, MA',
      href: '/marlborough/commercial-painting',
      note: 'A larger commercial market within the same region.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the form to describe your space and hours.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const grotonPages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const grotonHub: LocalPage = {
  key: 'groton',
  title: 'Painting Contractor in Groton, MA',
  description:
    'Interior, exterior, cabinet and commercial painting in Groton, MA. See what each service involves in a river-valley town and request a free estimate.',
  h1: 'Painting in Groton, Massachusetts',
  lede:
    'A guide to painting work in a town of antique village houses, 1980s colonials and a historic center, with all four services in one place.',
  intro: [
    'Groton sits in northwestern Middlesex County in the Nashua River valley, with West Groton set in the V between the Nashua and Squannacook rivers. It has a historic center along Main Street, where several state routes meet, and a spread of residential roads where houses range from 1890 to 2015 by build year.',
    'That range is what shapes painting here. A farmhouse with plaster and old clapboards needs repair-first work, while a newer colonial needs access and a clean finish across large surfaces. Pick a service below, or read the notes on this page to see how the pieces fit together.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'The Four Painting Services Available in Groton',
      intro: 'Each has its own page with details specific to Groton.',
      items: [
        {
          title: 'Inside the house: walls and trim',
          text: 'Walls, ceilings, trim and stairs, with plaster repair in older homes and lead-safe prep where the house predates 1978.',
        },
        {
          title: 'Outside the house: siding and doors',
          text: 'Siding, trim and doors, with prep for valley dampness, shade growth and freeze-thaw.',
        },
        {
          title: 'Kitchen and bath cabinet makeovers',
          text: 'Kitchen and bath cabinets refinished on their existing boxes, a common choice for 1980s oak.',
        },
        {
          title: 'Retail, office and school work',
          text: 'Storefronts, offices and institutional spaces painted around business hours.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Groton Houses Do Not Paint Alike',
      paragraphs: [
        'Published estimates put the median Groton home in the mid-1980s, but that number hides a wide spread. The older roads have antiques and farmhouses, the village areas around Groton Center and West Groton have older homes close together, and newer subdivisions hold colonials and capes from the late twentieth century.',
        'The ground matters too. Groton is in a river valley with numerous ponds, so low or shaded lots hold moisture against siding and basement walls, while open hilltop lots take wind and sun. The same paint spec rarely suits both.',
        'Painting plans also follow the calendar. Exterior work needs dry surfaces and moderate temperatures, so it clusters in late spring and early fall, while interior rooms and cabinets can be done through the winter months when the weather rules out outdoor work. Groton owners who plan ahead can pair the two and avoid a rush when the first warm weeks arrive.',
        'Because of this, a useful estimate starts with a description of the house: its age, siding, condition and what bothers you about it. The estimate form on this site is built for that.',
      ],
    },
    {
      kind: 'permit',
      heading: 'One Local Review Worth Knowing About',
      intro: 'Most Groton painting needs no town approval, but the historic center is the exception to check.',
      permit: GROTON_HDC_HUB,
    },
    {
      kind: 'checklist',
      heading: 'Before You Ask for Any Groton Painting Estimate',
      items: [
        'Know your house’s approximate age and whether it was built before 1978.',
        'Note whether the property is on or near Main Street in Groton Center.',
        'Walk the outside and list peeling, soft wood and green growth.',
        'Decide which rooms, trim and ceilings are included inside.',
        'For cabinets, check whether the boxes are solid and the layout works.',
        'For a business, note opening hours and areas that cannot close.',
        'Gather a few photos to describe the job on the form.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Year of Painting in Groton',
      items: [
        {
          title: 'Late winter planning',
          text: 'Interior work and cabinet projects fit this season, when outdoor painting cannot happen.',
        },
        {
          title: 'Spring thaw into June',
          text: 'Exterior inspections come first, then exterior painting as surfaces dry and nights warm.',
        },
        {
          title: 'August into the first cool weeks',
          text: 'A steady window for exterior finishing before cold returns, and a time many commercial interior jobs are scheduled.',
        },
        {
          title: 'November, before the holidays',
          text: 'Interior projects ahead of holiday hosting, and planning for next year’s exterior work.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Groton Painting Service Fits Which Situation',
      columns: ['Situation', 'Best-fit service', 'Why'],
      rows: [
        ['Faded or scuffed rooms in an older home', 'Interior painting', 'Plaster repair and trim work bring older rooms back.'],
        ['Peeling siding or green north wall', 'Exterior painting', 'Moisture and sun cause most failures; prep decides the result.'],
        ['Dated oak kitchen with sturdy boxes', 'Cabinet refinishing', 'Keeps the cabinets and changes the look.'],
        ['Main Street shop or office', 'Commercial painting', 'Scheduled around operations, with facade review checked.'],
      ],
    },
  ],
  faqs: [
    {
      q: 'What kinds of painting projects are common in Groton?',
      a: 'Interior repaints in older and newer homes, exterior repaints of wood and shingle houses, kitchen cabinet refinishing and storefront or office work are all typical. The mix reflects a town with both antique and late-twentieth-century housing.',
    },
    {
      q: 'Do I need town permission to repaint my Groton house?',
      a: 'Usually not. The exception is property in the Groton Center Historic District, where the Historic Districts Commission reviews renovation applications and facade changes visible from the district. Check with the Commission if your property is near Main Street.',
    },
    {
      q: 'How do I request an estimate for a Groton property?',
      a: 'Use the free estimate form on this site. Describe the property, the rooms or surfaces involved and any concerns, such as age of the house or water damage. Photos help make the estimate more accurate.',
    },
    {
      q: 'Does the age of a Groton house change how it is painted?',
      a: 'Yes. Houses built before 1978 may have lead paint, which brings lead-safe work rules for paid contractors. Older houses also tend to have plaster and many layers of paint, which means more preparation than a newer house with drywall.',
    },
    {
      q: 'Can several services be done on the same property?',
      a: 'Yes, many homeowners pair interior walls and cabinets or schedule exterior work in one season and interior work in another. Mention everything you are considering on the form so the work can be planned sensibly.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Groton',
      href: '/groton/interior-painting',
      note: 'Rooms, ceilings, trim and stairs.',
    },
    {
      label: 'Exterior painting in Groton',
      href: '/groton/exterior-painting',
      note: 'Siding, trim and doors in a river-valley setting.',
    },
    {
      label: 'Cabinet refinishing in Groton',
      href: '/groton/cabinet-refinishing',
      note: 'Kitchen and bath cabinets.',
    },
    {
      label: 'Commercial painting in Groton',
      href: '/groton/commercial-painting',
      note: 'Shops, offices and institutions.',
    },
    {
      label: 'Sudbury painting services',
      href: '/sudbury',
      note: 'A neighboring-region town overview for comparison.',
    },
  ],
};



