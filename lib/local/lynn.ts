import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * LYNN, MA: research sheet and page content.
 *
 * Sources used:
 *  - City of Lynn census information page (ZIP codes 01901-01905, 01910)
 *  - Housing age: NeighborhoodScout (about 47% of homes built before 1939),
 *    Point2Homes (median construction year 1946), MAPC housing report using
 *    ACS 2013-2017 (about 63% of housing in pre-war buildings), Homes.com
 *    (Lower Boston Street median 1915, Lynn Woods median 1955)
 *  - NPS NPGallery record 96001040, Diamond Historic District (boundaries and
 *    architectural styles)
 *  - Central Square Historic District: National Register nomination and SAH
 *    Archipedia (1889 Burned District, B&M viaduct 1913)
 *  - EPA Renovation, Repair and Painting Program page (opened)
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'Lead-based paint was banned for use in homes in 1978, and EPA says about three-quarters of U.S. homes built before 1978 still contain some of it.',
    'Anyone paid to do work that disturbs paint in housing or a child-occupied facility built before 1978 must be certified in lead-safe work practices, including sole proprietors.',
    'Homeowners working on their own home are generally outside the rule, but landlords doing work in a pre-1978 rental are covered.',
    'Massachusetts is one of the states EPA has authorized to run its own version of the program, so the state’s firm certification information applies to contractors here.',
  ],
};

export const lynnProfile: CityProfile = {
  slug: 'lynn',
  county: 'Essex County',
  zips: ['01901', '01902', '01903', '01904', '01905', '01910'],
  areas: [
    'Downtown and Central Square',
    'Diamond District',
    'Lynn Woods',
    'West Lynn',
    'Lower Boston Street',
    'Victory Road',
  ],
  housing:
    'Lynn is an old industrial city. Estimates put roughly 47% of homes before 1939 (NeighborhoodScout) and the median construction year near 1946 (Point2Homes), and a regional MAPC report counts about 63% of the housing in pre-war buildings. Triple-deckers and two-family houses fill the dense streets, with single-family capes, colonials and ranches from the 1940s to 1960s in the outer neighborhoods. Lower Boston Street has a median build year of 1915 and Lynn Woods about 1955 (Homes.com).',
  ground:
    'Lynn faces Massachusetts Bay, so the shoreline neighborhoods take salt air, wind-driven rain and strong sun directly. Inland, the city sits on rocky, hilly ground rising toward Lynn Woods, and dense blocks of closely spaced houses leave many walls shaded and slow to dry.',
  landmarks: [
    'Lynn Woods',
    'Lynn Shore Drive and the waterfront',
    'Diamond Historic District (National Register, bounded by Broad, Lewis, Ocean, Wave and Nahant Streets, Lynn Shore Drive and the Swampscott line)',
    'Central Square Historic District (rebuilt after the 1889 fire that burned the downtown)',
    'Downtown Lynn Cultural District',
    'The B&M railroad viaduct (1913) at the south edge of Central Square',
  ],
  roads: ['Lynn Shore Drive', 'Broad Street', 'Washington Street', 'Union Street', 'Munroe Street'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'lynn/interior-painting',
  title: 'Interior Painting in Lynn, MA: Triple-Deckers to Capes',
  description:
    'Interior painting for Lynn, MA homes: old plaster, triple-decker units, lead-safe prep in pre-1978 houses, trim and ceilings. Request a free estimate.',
  h1: 'Interior Painting for Lynn, Massachusetts Homes',
  lede:
    'Plaster walls, layered trim and multi-unit buildings: what painting the inside of a Lynn home really involves, room by room.',
  intro: [
    'Most of the housing in Lynn is old. Published estimates put somewhere near half of the city’s homes before 1939, and a regional MAPC report counts about 63% of the housing in pre-war buildings. Even the outer neighborhoods near Lynn Woods are mostly mid-century, with a median build year around 1955. That age shapes every interior job: plaster instead of drywall, trim with a century of paint on it, and the real chance of lead in the old layers.',
    'A good interior paint job in Lynn is therefore mostly preparation. The color you pick is the easy part. What decides whether the finish holds is how cracked plaster is repaired, how loose paint is removed, how glossy trim is scuffed and primed, and how a family or tenant keeps living in the space while it happens.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What an Old Lynn Interior Is Made Of',
      paragraphs: [
        'Walk into a Lynn two-family or triple-decker built around 1915, the median age on Lower Boston Street, and you are usually standing inside plaster over wood lath. Plaster is a fine surface, but it moves with the seasons. Hairline cracks open along door heads and at the corners of rooms, ceilings craze, and patches from old plumbing or wiring work show through new paint as dull or raised spots.',
        'Mid-century capes and ranches, common toward Lynn Woods, mix plaster with early drywall and sometimes wood paneling that was never meant to be painted. Each of those surfaces takes a different primer, and treating them all the same is how paint ends up peeling off paneling within a year.',
        'Trim is the other constant. Baseboards, window casings and door frames in older Lynn homes often carry many coats, and the thick buildup softens the profile of the molding. Whether to strip it back, skim it or simply sand and recoat is a judgment made on site, one door at a time.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Painting Rules for Pre-1978 Lynn Homes',
      intro:
        'Because so many Lynn buildings predate 1978, the federal lead rule matters more here than in a newer suburb. This is what the EPA page says.',
      permit: EPA_RRP,
    },
    {
      kind: 'steps',
      heading: 'Painting Around a Household That Stays Put',
      intro: 'Nobody moves out of a Lynn triple-decker for a paint job, so the sequence has to work around people.',
      steps: [
        {
          title: 'Walk each unit and mark what is damaged',
          desc: 'Cracks, water stains, loose paint and nail pops get marked with tape on the first walk-through, so the written scope matches what you can see.',
        },
        {
          title: 'Decide the room order with the household',
          desc: 'Bedrooms usually go first or last depending on who needs them. Kitchens and bathrooms are short jobs worth scheduling around meals and showers.',
        },
        {
          title: 'Protect floors, stairs and shared hallways',
          desc: 'Common stairs in multi-family buildings need runners and masking, because neighbors use them all day.',
        },
        {
          title: 'Repair before any paint opens',
          desc: 'Plaster is patched and sanded, stains are sealed, and glossy surfaces are scuffed. Primer goes on the repairs before the finish coats.',
        },
        {
          title: 'Cut in, roll and recoat',
          desc: 'Ceilings first, walls second, trim last. Windows and doors stay usable by scheduling the sticky ones to dry before they are closed.',
        },
        {
          title: 'Walk the finish in daylight',
          desc: 'Raking light shows missed spots that lamps hide. A final walk with the owner or tenant catches them while the tape is still up.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Problems We Look for in Lynn Plaster and Trim',
      items: [
        {
          title: 'Map cracks on ceilings',
          text: 'Branching cracks across a ceiling usually mean the plaster has let go of the lath. Filling them without re-securing the plaster means the crack returns.',
        },
        {
          title: 'Peeling near radiators and windows',
          text: 'Condensation and steam heat loosen paint in the same spots every winter. The fix is moisture control plus a stain-blocking primer, not another coat.',
        },
        {
          title: 'Stained corners from past roof or pipe leaks',
          text: 'Old brown rings bleed through ordinary paint. They need a sealing primer, and any active leak needs fixing first.',
        },
        {
          title: 'Chipped lower walls in stairwells',
          text: 'Shared stairs take scuffs and bags. A washable satin finish handles that better than flat.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Settle Before Painting a Lynn Home',
      intro: 'Worth writing down and answering before anyone opens a can.',
      items: [
        'Was the building built before 1978, and has anyone tested the older paint layers?',
        'Does a child under six, or a pregnant resident, live in the unit?',
        'Which rooms have cracked or bubbling plaster that needs repair first?',
        'Is the trim being repainted as-is, or is it thick enough to need stripping?',
        'Do you need a finish that wipes clean, such as in a stairwell, kitchen or kids’ room?',
        'How will pets, medications and furniture be handled while rooms are masked?',
        'If the building has several units, who is coordinating access with each tenant?',
      ],
    },
    {
      kind: 'compare',
      heading: 'Choosing Sheen by Room in a Lynn Home',
      columns: ['Room', 'Typical finish', 'Why it fits'],
      rows: [
        ['Ceilings with old patches', 'Flat', 'Hides roller marks and repairs that glossier paint would highlight.'],
        ['Living rooms and bedrooms', 'Matte or eggshell', 'Forgives plaster waves while still wiping clean.'],
        ['Kitchens and baths', 'Satin or semi-gloss', 'Stands up to steam and splatter near heat and water.'],
        ['Trim, doors, stair rails', 'Semi-gloss', 'Hard to scuff and easy to wipe, with a crisp edge against the wall.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Condos, Lofts and Downtown Units',
      paragraphs: [
        'Downtown Lynn has converted loft-style apartments near Central Square, a district rebuilt after an 1889 fire. Those spaces bring their own questions: high ceilings, exposed brick walls that should stay unpainted, and condo rules about work hours and elevator or stair use. Check your association’s rules before scheduling.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Does my Lynn house probably have lead paint?',
      a: 'If it was built before 1978, it may. With so much of Lynn’s housing from before 1939, the odds are higher here than in newer suburbs. A certified inspector can test it. Until then, the safe assumption is that older layers on trim, windows and doors contain lead.',
    },
    {
      q: 'Can you paint over wallpaper in an old Lynn apartment?',
      a: 'Sometimes, but it often shows through or peels. Removing it and priming the plaster underneath usually gives a smoother, longer-lasting result, particularly when more than one layer is stacked up.',
    },
    {
      q: 'How do I deal with cracks that keep coming back in my plaster ceiling?',
      a: 'Recurring cracks usually mean the plaster has come loose from the lath or the house is moving with the seasons. Repair involves re-securing the plaster, taping the cracks and priming before paint. Flexible patching compounds help where movement is normal.',
    },
    {
      q: 'Should a landlord in Lynn paint between tenants?',
      a: 'It is common practice to refresh walls and trim between tenants. In a pre-1978 rental, lead-safe work practices apply to anyone paid to disturb paint, as the EPA page on this rule explains. Ask the contractor about it up front.',
    },
    {
      q: 'What is the best way to paint a stairwell shared with other units?',
      a: 'Coordinate with neighbors, mask the treads and rails, and use a washable finish. Paint the wall in sections so the stairs stay usable, and post a notice about wet surfaces and drying times.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Lynn',
      href: '/lynn/exterior-painting',
      note: 'The outside of the same older house takes salt air and shaded walls.',
    },
    {
      label: 'Cabinet refinishing in Lynn',
      href: '/lynn/cabinet-refinishing',
      note: 'Pair a kitchen repaint with its cabinets.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'Background reading before any pre-1978 repaint.',
    },
    {
      label: 'Interior painting in Salem',
      href: '/salem/interior-painting',
      note: 'The next North Shore city, with its own old-house stock.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send photos of the rooms with the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'lynn/exterior-painting',
  title: 'Exterior Painting in Lynn, MA: Salt Air & Shade',
  description:
    'Exterior house painting in Lynn, MA: coastal salt and wind, shaded city lots, clapboard and vinyl, Diamond District homes and the best season windows.',
  h1: 'Exterior House Painting in Lynn, MA',
  lede:
    'Wind off Massachusetts Bay, tight city lots and a century of paint layers: how exterior work is planned for Lynn buildings.',
  intro: [
    'Lynn sits on Massachusetts Bay. Homes along Lynn Shore Drive and in the Diamond District get salt air, wind-driven rain and long sun exposure on the harbor side. Streets away from the water, houses sit shoulder to shoulder, so some walls get almost no sun and stay damp long after rain.',
    'Those two conditions, coast and crowding, are the main reasons exterior paint fails in this city. The rest comes from age: a house from 1915 may carry many coats, and every coat adds weight that eventually lets go in sheets.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'How Weather Wears Out Paint on a Lynn Exterior',
      intro: 'Four patterns show up again and again.',
      items: [
        {
          title: 'Salt film on the bay side',
          text: 'Salt settles on siding and trim and holds moisture against the paint. Washing before coating matters more near the shore than almost anywhere inland.',
        },
        {
          title: 'Algae on shaded north walls',
          text: 'Where a neighboring triple-decker blocks the sun, walls stay green. Mildew has to be treated, not just painted over.',
        },
        {
          title: 'Freeze-thaw at joints and sills',
          text: 'Water gets into open caulk lines, freezes and pops the paint off at corners, window sills and the bottoms of porch posts.',
        },
        {
          title: 'Peeling after too many coats',
          text: 'A thick old film cracks like dried mud. It has to be scraped back to a sound edge before anything new will bond.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types on Lynn Houses and How Each Is Painted',
      columns: ['Siding', 'Where you see it in Lynn', 'Prep that matters'],
      rows: [
        [
          'Wood clapboard',
          'Pre-war two-families and Diamond District houses',
          'Scrape loose paint, replace rotted boards, caulk joints and use a bonding primer.',
        ],
        [
          'Wood shingle',
          'Older capes and Victorian detailing',
          'Shingles absorb a lot of paint and need a full-coverage primer coat.',
        ],
        [
          'Asbestos or fiber-cement shingle',
          'Some mid-century homes',
          'Do not sand or scrape. Cleaning and a masonry-grade primer are the careful route; testing questions come first.',
        ],
        [
          'Aluminum and vinyl',
          'Many triple-deckers resided in recent decades',
          'Vinyl can be painted with colors that are not darker than the original; aluminum needs oxidation removed.',
        ],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Painting Windows Around the Lynn Calendar',
      items: [
        {
          title: 'Spring on the Lynn shoreline',
          text: 'The shore stays cool and damp into May. Wait for steady days above about 50°F and dry nights before coating.',
        },
        {
          title: 'Summer sun on the bay side',
          text: 'The best window overall. Work the shaded sides in the afternoon and the bay side in the morning, before direct sun flashes the paint dry.',
        },
        {
          title: 'September along the North Shore',
          text: 'Cooler air and lower humidity make September a quality time to paint, with enough daylight to finish each side.',
        },
        {
          title: 'Late fall and winter',
          text: 'Cold and sea fog make exterior paint cure poorly. Use this time for planning, color choices and booking.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Diamond District and Other Historic Streets',
      paragraphs: [
        'The Diamond Historic District is on the National Register, bounded roughly by Broad, Lewis and Ocean Streets, the Swampscott line, Lynn Shore Drive and Wave and Nahant Streets. The record lists Federal, Greek Revival and Gothic Revival styles. National Register listing is an honor and does not by itself control what owners do to their houses. Whether any local review applies to your address is something to confirm with the City of Lynn before choosing colors or changing materials.',
        'On houses with this kind of detail, the painter’s job is to preserve it: keeping crisp edges on brackets and window heads instead of burying them under heavy coats, and using colors that suit the style.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Order of Work on a Lynn House Exterior',
      steps: [
        {
          title: 'Wash and treat',
          desc: 'Remove salt, dirt and mildew. Let the siding dry fully before anything else starts.',
        },
        {
          title: 'Scrape and sand',
          desc: 'Remove loose paint to a firm edge. On pre-1978 buildings, lead-safe containment is part of this step.',
        },
        {
          title: 'Repair wood and joints',
          desc: 'Replace rotted boards and trim, fill nail holes, and caulk the joints that move.',
        },
        {
          title: 'Prime bare and patched areas',
          desc: 'Spot-prime wood and metal, then use a full prime coat over very chalky or shingled surfaces.',
        },
        {
          title: 'Two finish coats',
          desc: 'Siding first, trim after. Two coats are the standard for exposed Lynn walls.',
        },
        {
          title: 'Inspect and clean up',
          desc: 'Walk the house with the owner, touch up, and clear paint chips from the yard and neighbors’ side.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Walk-Around Before You Ask for an Exterior Estimate',
      items: [
        'Look for bare wood or peeling on the shaded side of the house.',
        'Press a screwdriver into window sills and porch posts to check for soft wood.',
        'Check whether the paint chalks onto your hand on the bay-facing wall.',
        'Note which walls sit within a few feet of a neighboring building, since access affects scaffolding.',
        'Look at the caulk around windows, doors and trim for gaps.',
        'Ask whether the house was built before 1978, since that affects how scraping is done.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often does a house near the water in Lynn need repainting?',
      a: 'There is no fixed number. Salt exposure, sun direction and the quality of the previous prep all matter. Bay-facing walls often show wear first, so inspect them every year and plan for the whole house when they start to fail.',
    },
    {
      q: 'What should I do about green algae on my north wall in Lynn?',
      a: 'Treat it with a cleaner made for mildew and rinse well before painting. Painting over it only hides it for a season. Trimming back shrubs and improving airflow helps keep it from returning.',
    },
    {
      q: 'Can vinyl siding on a Lynn triple-decker be painted?',
      a: 'Yes, with the right coatings. Choose a color about as light as the existing siding or lighter, because dark colors absorb heat and can warp vinyl. Wash it well and use paint made for vinyl.',
    },
    {
      q: 'Does a house in the Diamond District need approval to repaint?',
      a: 'The National Register listing does not by itself limit private work. Whether any local review applies depends on your address, so ask the City of Lynn before changing colors or materials.',
    },
    {
      q: 'Will scaffolding fit between houses on my Lynn street?',
      a: 'On tight lots it may not, and ladders or lifts take its place. Tell the estimator how many feet separate your house from the next, and whether a driveway or sidewalk will be blocked.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Lynn',
      href: '/lynn/interior-painting',
      note: 'The inside of the same house, with its own prep questions.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How coatings compare in freeze-thaw and humidity.',
    },
    {
      label: 'Exterior painting in Salem',
      href: '/salem/exterior-painting',
      note: 'The next coastal city to the north.',
    },
    {
      label: 'Painting in Lynn overview',
      href: '/lynn',
      note: 'All four services in one place.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form to start.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'lynn/cabinet-refinishing',
  title: 'Cabinet Refinishing in Lynn, MA: Old Kitchens Redone',
  description:
    'Cabinet refinishing for Lynn, MA kitchens: painted-over wood, triple-decker galley layouts, mid-century cabinets, refinish versus replace. Free estimate.',
  h1: 'Kitchen Cabinet Refinishing in Lynn, MA',
  lede:
    'Galley kitchens in two-families, 1950s wood cabinets and layers of old paint: what refinishing can and cannot fix in a Lynn kitchen.',
  intro: [
    'Kitchens in Lynn homes tend to be small and old. A triple-decker from around 1915 often has a narrow galley kitchen on each floor, and a 1950s cape near Lynn Woods may still hold its original wood cabinets. Replacing every box is expensive and sometimes impossible in a tight room, so refinishing is a practical option for many owners.',
    'Refinishing does not change a layout. It changes the surface: the color, the sheen, the feel of the doors. When the boxes are solid, that is often all a kitchen needs. When they are not, it is better to learn that before spending money on paint.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Lynn Kitchen Decision Table',
      intro: 'Which one fits depends on the cabinet boxes more than the doors.',
      columns: ['Situation in the kitchen', 'Refinish', 'Replace'],
      rows: [
        ['Solid wood boxes, tired finish', 'Usually the sensible choice.', 'Rarely needed.'],
        ['Water-swollen particleboard under the sink', 'Only after the damaged box is repaired.', 'Often better for that run.'],
        ['Layout does not work for the household', 'Does not change the layout.', 'The only way to move things.'],
        ['Galley with no room for new boxes', 'Keeps the existing fit.', 'Custom sizing may cost more.'],
      ],
    },
    {
      kind: 'prose',
      heading: 'Cabinets From Different Lynn Eras',
      paragraphs: [
        'In two-families and triple-deckers from the early twentieth century, kitchen cabinets are often a mix: original built-ins, mid-century additions and later box cabinets from different decades, all in one room. Matching them takes a unified finish, which paint can provide.',
        'Mid-century houses near Lynn Woods tend to have flat-panel birch or maple doors that were varnished and later painted by an owner. Those carry grease and old stripper residue, so the first step is a thorough degreasing before sanding.',
        'Because Lynn’s housing stock is so old, any paint under the current coat may contain lead. Sanding cabinets in a pre-1978 kitchen is the kind of work the EPA rule covers, so raise it with any painter you talk to.',
      ],
    },
    {
      kind: 'steps',
      heading: 'How Cabinets Are Refinished Without Gutting the Kitchen',
      steps: [
        {
          title: 'Label and remove doors and hardware',
          desc: 'Every door and drawer is numbered, so it goes back in the same opening. Hinges and pulls are bagged by cabinet.',
        },
        {
          title: 'Degrease every surface',
          desc: 'Cooking residue is the number one reason a new finish peels. It is cleaned off before sanding starts.',
        },
        {
          title: 'Repair dings, gaps and open joints',
          desc: 'Wood filler goes into nicks and old hardware holes, and cracked frames are glued and clamped.',
        },
        {
          title: 'Sand and prime',
          desc: 'A scuff sand gives the primer something to grab. A bonding primer is used on slick or stained surfaces.',
        },
        {
          title: 'Apply the finish coats',
          desc: 'A hard-wearing cabinet enamel is applied in thin coats with light sanding between them, off the doors where possible.',
        },
        {
          title: 'Cure and reinstall',
          desc: 'Doors stay off until the finish is hard enough to handle. Hinges are adjusted so everything closes square.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Finish Choices That Suit Small Lynn Kitchens',
      items: [
        {
          title: 'Light colors for narrow rooms',
          text: 'White and pale gray bounce light in a galley with one window. Darker colors show every fingerprint in tight spaces.',
        },
        {
          title: 'Satin over gloss',
          text: 'Satin hides surface waves in old doors that a gloss would show.',
        },
        {
          title: 'Two-tone for mixed cabinets',
          text: 'When old and newer cabinets differ, painting uppers one color and lowers another can make the mismatch look intentional.',
        },
        {
          title: 'New hardware to finish the job',
          text: 'Swapping pulls is the cheapest way to change the look. Fill old holes if the spacing is different.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Living Without Cabinet Doors for a Few Days',
      paragraphs: [
        'The practical side of refinishing is the disruption. Doors and drawer fronts leave the house to be sprayed or brushed, and the frames are finished in place. In a small Lynn kitchen with one counter and no dining room, that means planning meals that need no cabinet storage and moving dishes into boxes for the duration.',
        'Ask how the cabinet interiors will be handled. Most jobs paint only the visible surfaces, but if the shelves are grimy or stained, discuss painting the inside of the boxes too. It is a small extra step that makes the finished kitchen feel new.',
        'Finally, give the finish time. Enamel can feel dry within a day and still be soft enough to dent for a couple of weeks. Gentle use at first is the cheapest insurance you can buy.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Commit to Refinishing Cabinets in Lynn',
      items: [
        'Press on the bottom of the sink base. Soft or swollen means the box needs repair.',
        'Check whether doors are solid wood, veneer or laminate. Laminate needs a special primer.',
        'Note how many layers of old paint are already there and whether any are peeling.',
        'Ask whether the building predates 1978 and how the contractor handles sanding dust.',
        'Decide whether the layout is acceptable. Refinishing will not fix it.',
        'Plan where meals will happen while doors are off.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing a Cabinet Job in a Lynn Home',
      items: [
        {
          title: 'Humid summer months',
          text: 'Enamel cures slowly in muggy air. A dehumidifier or air conditioning helps.',
        },
        {
          title: 'Heated winter weeks',
          text: 'Radiators dry the air, which helps curing, but dust travels. Keep the work area sealed.',
        },
        {
          title: 'Mild-weather ventilation weeks',
          text: 'Open windows help ventilation, as long as the weather is mild.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can cabinets in a Lynn triple-decker be refinished one floor at a time?',
      a: 'Yes. Each unit is its own kitchen, so work can be scheduled between tenants or floor by floor. Each unit needs its own prep and cure time.',
    },
    {
      q: 'What happens to cabinets that were already painted many times?',
      a: 'The old paint is scuffed or stripped back until the surface is sound, then primed. Heavy buildup can fill in the profile of door panels, so some doors may need more prep.',
    },
    {
      q: 'Is refinishing better than buying new cabinets?',
      a: 'When the boxes are in good shape and the layout works, refinishing often makes sense. When boxes are damaged or the layout has to change, replacement is the better route. The right answer depends on the cabinets themselves.',
    },
    {
      q: 'Does the finish hold up around a stove and sink in a small kitchen?',
      a: 'A cabinet-grade enamel applied over a clean, primed surface is designed for that. Wiping splatters promptly and avoiding harsh abrasives keeps it looking good.',
    },
    {
      q: 'Can you change the color of stained wood cabinets to white?',
      a: 'Yes. Wood grain shows through unless it is filled or primed heavily, so decide whether you want visible grain. Oak has pronounced grain that needs grain filler for a smooth look.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A closer look at the cost and trade-offs.',
    },
    {
      label: 'Interior painting in Lynn',
      href: '/lynn/interior-painting',
      note: 'Walls and trim to match new cabinets.',
    },
    {
      label: 'Cabinet refinishing in Salem',
      href: '/salem/cabinet-refinishing',
      note: 'Nearby city, similar older kitchens.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send photos of your kitchen with the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'lynn/commercial-painting',
  title: 'Commercial Painting in Lynn, MA: Downtown to Waterfront',
  description:
    'Commercial painting in Lynn, MA: storefronts near Central Square, loft and mixed-use buildings, after-hours scheduling and occupied-space planning.',
  h1: 'Commercial Painting in Lynn, Massachusetts',
  lede:
    'Storefronts, offices and mixed-use buildings in an old industrial city, painted around the people who use them.',
  intro: [
    'Lynn has a dense downtown. Central Square is a historic district rebuilt after the 1889 fire that burned much of the center, and the Downtown Lynn Cultural District now covers a mix of shops, studios, offices and loft-style housing. Many of the buildings are brick, old, and occupied while work goes on.',
    'Commercial painting here is mostly about logistics. The brick, trim and signage can be handled by any competent crew. The harder part is working around opening hours, tenants upstairs and sidewalks that people actually use.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'Planning Paint Work in an Occupied Lynn Building',
      steps: [
        {
          title: 'Map the occupants',
          desc: 'List every tenant, their hours, and any area that must stay accessible, like an entrance, a clinic room or a back stock area.',
        },
        {
          title: 'Choose the work window',
          desc: 'Retail often prefers early mornings or closed days. Offices may choose weekends. Restaurants usually need to work around service.',
        },
        {
          title: 'Phase the building',
          desc: 'Paint one floor, suite or zone at a time so only part of the space is out of use at once.',
        },
        {
          title: 'Control odor and dust',
          desc: 'Low-odor coatings, barriers and air movement keep neighboring suites usable.',
        },
        {
          title: 'Protect fixtures and signage',
          desc: 'Fixtures, displays and floors are covered or moved before any prep begins.',
        },
        {
          title: 'Sign off zone by zone',
          desc: 'Each completed zone is walked and approved before furniture comes back.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Building Types Around Lynn and What They Need',
      columns: ['Building', 'Typical paint need', 'Planning point'],
      rows: [
        [
          'Brick storefront near Central Square',
          'Trim, doors, cornices and sometimes the brick face',
          'Sidewalk access and the exposed street side.',
        ],
        [
          'Loft or mixed-use building',
          'Common hallways, stairs, units between tenants',
          'Residents live above while work is done below.',
        ],
        [
          'Office suite',
          'Walls, ceilings, doors',
          'Weekend or evening scheduling.',
        ],
        [
          'Waterfront-adjacent commercial space',
          'Exterior metal, trim and siding',
          'Salt air makes corrosion control and washing more important.',
        ],
      ],
    },
    {
      kind: 'prose',
      heading: 'Brick and Historic Downtown Facades',
      paragraphs: [
        'Central Square’s buildings were put up quickly after the 1889 fire. The district’s edge is marked by structures like the Woodbury Building on Munroe Street, and the rail viaduct from 1913 forms its southern boundary. Painting a facade of this age starts by deciding what should be painted at all. Unpainted brick is usually better left alone, because paint can trap moisture.',
        'For trim, cornices and cast-iron details, the work is prep-heavy: scraping, rust treatment, priming and then durable finishes. Because the district is on the National Register, ask the City of Lynn whether review applies to the address before changing exterior colors.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Working Around Tenants Upstairs and Shoppers Below',
      paragraphs: [
        'Many Lynn downtown buildings stack uses: a shop or office at street level and apartments or studios above. Paint fumes, noise and wet surfaces on a shared stair affect everyone, so one notice to every occupant a few days ahead saves trouble. Say which days the stairs will be masked, which entrance to use and when the smell should fade.',
        'Owners of several units can save time by painting each vacated space as soon as it empties instead of waiting for a building-wide project. A single apartment or suite is a short job, and the next tenant moves into a clean, consistent space.',
        'For businesses that cannot close, the usual answer is to divide the floor plan into zones. One zone is emptied, painted and returned while the rest keeps working, and the crew moves on once the owner has signed off on the finished area.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for a Lynn Business Owner Before Painting',
      items: [
        'When are the quietest hours, and can the space be closed for them?',
        'Does the lease require landlord approval for colors?',
        'Which areas must stay open to customers?',
        'Do fire exits, signage or sprinkler heads need protection?',
        'Is the building older than 1978, and what is known about the paint layers?',
        'Who will approve the final work, and when?',
        'Does the building have neighbors or tenants who need notice?',
      ],
    },
    {
      kind: 'cards',
      heading: 'Things That Slow Commercial Jobs Down in Lynn',
      items: [
        {
          title: 'Street parking and loading',
          text: 'Downtown streets are tight. Plan where materials will be staged.',
        },
        {
          title: 'Tenant turnover',
          text: 'A vacated unit is the easiest time to paint. Coordinate with the landlord.',
        },
        {
          title: 'Moisture in brick',
          text: 'Wet walls prevent paint from bonding. Fix leaks before coating.',
        },
        {
          title: 'Rust on old metal',
          text: 'Railings, fire escapes and storefront frames need rust treatment, not just a topcoat.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Seasonal Windows for Lynn Commercial Work',
      items: [
        {
          title: 'Spring interior refresh downtown',
          text: 'Interior work fits well after winter. Exterior waits for dry, mild days.',
        },
        {
          title: 'Summer exterior season for storefronts',
          text: 'Best for exteriors. Retail tourism or events may affect scheduling.',
        },
        {
          title: 'Fall touch-ups before winter',
          text: 'A good time for exterior touch-ups before winter.',
        },
        {
          title: 'Winter interior-only weeks',
          text: 'Interior only. Many businesses are slower after the holidays.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Lynn shop stay open while the interior is painted?',
      a: 'Often yes, with phased work, low-odor coatings and barriers. Some owners prefer closing for a day or working overnight. Discuss the options in the estimate.',
    },
    {
      q: 'Do I need landlord approval to repaint my Lynn storefront?',
      a: 'Often yes. Check the lease for color, signage and exterior alteration rules before choosing anything.',
    },
    {
      q: 'Should I paint the brick on my Central Square building?',
      a: 'Often it is better not to. Paint can trap moisture in brick. Trim, doors and metal are usually the better targets. If the brick is already painted, repainting is a different question.',
    },
    {
      q: 'How do you handle a mixed-use building with apartments above?',
      a: 'Notify residents, schedule noisy or smelly work at times that suit them, and protect common stairs and hallways. Low-odor products help.',
    },
    {
      q: 'What about painting in a waterfront-adjacent commercial building?',
      a: 'Salt air speeds corrosion on metal and weathers paint faster. Wash surfaces, treat rust and choose coatings made for marine-influenced environments.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'General planning guidance.',
    },
    {
      label: 'Exterior painting in Lynn',
      href: '/lynn/exterior-painting',
      note: 'Weather exposure along the coast.',
    },
    {
      label: 'Commercial painting in Salem',
      href: '/salem/commercial-painting',
      note: 'Another North Shore downtown.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe the building and hours in the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const lynnHub: LocalPage = {
  key: 'lynn',
  title: 'Painters in Lynn, MA: Interior, Exterior & More',
  description:
    'Painting in Lynn, MA: interior, exterior, cabinet refinishing and commercial work for old plaster homes, coastal exposure and downtown buildings.',
  h1: 'Painting Services in Lynn, Massachusetts',
  lede:
    'An old coastal city of triple-deckers, capes and brick storefronts. Here is how painting differs in Lynn and where to start.',
  intro: [
    'Lynn is the largest city on the North Shore, with about 101,000 residents at the 2020 Census. It runs from the waterfront along Lynn Shore Drive up into the hills around Lynn Woods, and the housing changes with the ground: dense two-families and triple-deckers in the older neighborhoods, capes and ranches farther out.',
    'Three facts shape nearly every painting job here. The housing is old, with estimates putting 47% or more before 1939. The city faces Massachusetts Bay, so salt and wind reach the shoreline streets. And buildings stand close together, so access and shade are constant factors.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Painting Jobs, Four Lynn Angles',
      intro: 'Each service has its own page for Lynn.',
      items: [
        {
          title: 'Inside: plaster, trim and lead-aware prep',
          text: 'Plaster repair, thick trim and lead-aware prep in pre-1978 homes. See the interior page.',
        },
        {
          title: 'Outside: salt, shade and freeze-thaw',
          text: 'Salt, shade and freeze-thaw on clapboard, shingle and vinyl. See the exterior page.',
        },
        {
          title: 'Kitchens: galley layouts and old wood doors',
          text: 'Small galley kitchens and mid-century wood doors. See the cabinet page.',
        },
        {
          title: 'Business: storefronts and mixed-use blocks',
          text: 'Downtown storefronts and occupied mixed-use buildings. See the commercial page.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'A City of Many Neighborhoods',
      paragraphs: [
        'The City of Lynn lists ZIP codes 01901 through 01905 and 01910. Downtown and Central Square are the commercial core. The Diamond District sits along the shore at the Swampscott line. Lynn Woods anchors the hills, and West Lynn and Lower Boston Street hold older, denser housing, with a median build year of about 1915 on Lower Boston Street.',
        'Each area asks something different of a painter. Shore-side houses need salt-aware prep, hillside capes are often easier to access, and tight downtown blocks make staging a problem.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Starting a Painting Project in Lynn',
      items: [
        'Find out roughly when the building was built.',
        'Walk the exterior and note bare wood, peeling and soft trim.',
        'Photograph the rooms or storefront you want painted.',
        'Decide what must stay usable during work.',
        'Check your lease, condo rules or local requirements for color changes.',
        'Send photos with the online estimate form.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Where Lynn Neighborhoods Differ for Painters',
      columns: ['Area', 'Typical buildings', 'Main concern'],
      rows: [
        ['Shore and Diamond District', 'Older clapboard houses', 'Salt, sun and historic detail.'],
        ['Downtown and Central Square', 'Brick commercial and lofts', 'Occupied space and access.'],
        ['West Lynn and Lower Boston Street', 'Two-families and triple-deckers', 'Plaster, lead paint and tight lots.'],
        ['Near Lynn Woods', 'Mid-century capes and ranches', 'Mixed wall materials and shaded siding.'],
      ],
    },
    {
      kind: 'steps',
      heading: 'From Request to Finished Walls',
      steps: [
        {
          title: 'Send the request',
          desc: 'Use the online form with the address, the job type and photos.',
        },
        {
          title: 'Review the scope',
          desc: 'The estimate should name each surface, the prep and the coats.',
        },
        {
          title: 'Plan around the building',
          desc: 'Occupants, parking, access and weather get settled before the start date.',
        },
        {
          title: 'Prep and paint',
          desc: 'Repairs first, then primer and finish coats.',
        },
        {
          title: 'Final walk',
          desc: 'Inspect the work in daylight and note touch-ups.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Salt, Shade and Crowded Lots: What Sets Lynn Apart',
      paragraphs: [
        'Lynn’s coastline puts salt air and driving rain on the shore side of town. Away from the water, houses are built so close together that some walls stay in shade most of the year. Both conditions shorten the life of exterior paint and make a thorough wash and mildew treatment worth the time.',
        'Access matters just as much. On a typical Lynn street a driveway may be shared, the next house may be an arm’s length away and street parking is tight. An estimator who sees the lot in person, or in good photos, can plan ladders, lifts and staging that fit.',
        'Inside, the same age shows up as plaster that moves, trim with many coats and, in rentals, a steady cycle of tenant turnover that calls for quick, clean repaints between leases.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Lead Paint in Lynn Buildings',
      paragraphs: [
        'With so much pre-war housing, lead paint is a real consideration here. Anyone paid to disturb paint in a pre-1978 home must follow lead-safe work practices. Ask any painter how they handle containment and cleanup, and read the state guidance on lead before work starts.',
      ],
    },
  ],
  faqs: [
    {
      q: 'What makes painting in Lynn different from inland towns?',
      a: 'The age of the housing, salt exposure near the shore and tight lots. Together they mean more prep, more attention to moisture and careful access planning.',
    },
    {
      q: 'Which painting service do Lynn homeowners usually start with?',
      a: 'It varies. Exterior work is often driven by peeling paint, while interior work follows plaster repairs or a new tenant. Start with whichever problem is most visible.',
    },
    {
      q: 'How do I request an estimate for a Lynn property?',
      a: 'Use the free estimate form on the site. Include the address, the type of work and a few photos.',
    },
    {
      q: 'Do you paint both houses and businesses in Lynn?',
      a: 'The site covers interior, exterior, cabinet and commercial painting. Residential and business projects each have a page with details.',
    },
    {
      q: 'Is it better to paint inside or outside first?',
      a: 'Exterior work depends on the season, so it often goes first in the warm months. Interior work can be done any time of year.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Lynn',
      href: '/lynn/interior-painting',
      note: 'Plaster, trim and lead-safe prep.',
    },
    {
      label: 'Exterior painting in Lynn',
      href: '/lynn/exterior-painting',
      note: 'Salt air and shaded walls.',
    },
    {
      label: 'Cabinet refinishing in Lynn',
      href: '/lynn/cabinet-refinishing',
      note: 'Galley and mid-century kitchens.',
    },
    {
      label: 'Commercial painting in Lynn',
      href: '/lynn/commercial-painting',
      note: 'Downtown and mixed-use buildings.',
    },
    {
      label: 'Painting in Salem',
      href: '/salem',
      note: 'The neighboring North Shore city.',
    },
  ],
};

export const lynnPages: LocalPage[] = [interior, exterior, cabinets, commercial];
