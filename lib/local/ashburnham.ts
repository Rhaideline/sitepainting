import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * ASHBURNHAM, MA.
 * Sources opened: Wikipedia town and Ashburnham Center Historic District pages
 * (NRHP #99000050, listed 1999; NOAA 1991-2020 normals for Ashburnham North),
 * and the EPA Renovation, Repair and Painting program pages.
 */

const RRP_INTERIOR: PermitFact = {
  authority: 'U.S. EPA, Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP Program',
  rules: [
    'EPA states that anyone paid to perform work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978 must be certified, and their employees trained.',
    'The rule covers firms of every size, including sole proprietorships, and property managers who do this work in pre-1978 residential buildings.',
    'In general the rule does not apply to homeowners working on their own pre-1978 home, but it does apply if you rent all or part of it or run a childcare center there.',
    'EPA lists Massachusetts among the states authorized to run their own program, so ask the painter which certification covers the job.',
  ],
};

const RRP_EXTERIOR: PermitFact = {
  authority: 'U.S. EPA, Lead RRP Rule',
  sourceUrl: 'https://www.epa.gov/lead/lead-renovation-repair-and-painting-program-rules',
  sourceLabel: 'epa.gov: RRP rules',
  rules: [
    'Firms doing renovation, repair and painting that disturbs lead-based paint in pre-1978 homes, child care facilities and kindergartens must be EPA- or state-certified.',
    'Those firms must use certified renovators who follow specific work practices meant to prevent lead contamination.',
    'The page says the requirements became fully effective April 22, 2010, and that they reach in-house maintenance staff and many outside contractors.',
    'Scraping an old clapboard house is exactly the kind of paint-disturbing work the rule describes, so ask for the firm’s certification before the first ladder goes up.',
  ],
};

const RRP_HUB: PermitFact = {
  authority: 'U.S. EPA lead-safe certification program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP Program',
  rules: [
    'Under the program, a contractor paid to disturb paint in a home built before 1978 has to hold certification, and the crew has to be trained in lead-safe methods.',
    'Owners working on their own pre-1978 house are generally outside the rule, but landlords and anyone running a childcare center from the home are not.',
    'For a town whose village houses date to the mid-1800s, that covers a large share of the painting work a homeowner might hire out.',
  ],
};

const RRP_CABINET: PermitFact = {
  authority: 'U.S. EPA, RRP Program',
  sourceUrl: 'https://www.epa.gov/lead/lead-renovation-repair-and-painting-program-rules',
  sourceLabel: 'epa.gov: RRP rules',
  rules: [
    'The rule applies to renovation, repair and painting that disturbs lead-based paint in homes, child care facilities and kindergartens built before 1978.',
    'Covered firms must be EPA- or state-certified and use certified renovators who follow the rule’s work practices.',
    'Sanding a century-old kitchen door stack is paint-disturbing work in the rule’s sense, so a refinisher should be able to say how it is handled.',
  ],
};

const RRP_COMMERCIAL: PermitFact = {
  authority: 'U.S. EPA, RRP Program (child-occupied facilities)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: RRP Program',
  rules: [
    'EPA says renovations of child-occupied facilities in buildings built before 1978 may only be performed by lead-safe certified renovation firms.',
    'Property management companies that perform or offer work that disturbs paint in a pre-1978 residential building must become certified firms too.',
    'That matters for a mixed-use block with apartments above a storefront, or a daycare space in an older building.',
  ],
};

export const ashburnhamProfile: CityProfile = {
  slug: 'ashburnham',
  county: 'Worcester County',
  zips: ['01430'],
  areas: ['Ashburnham Center', 'South Ashburnham', 'Upper Naukeag Lake shoreline', 'Cushing Academy campus'],
  housing:
    'The oldest dense housing is in Ashburnham Center, a National Register district listed in 1999 with 189 historically significant buildings, mostly residential or civic, many of them Greek Revival houses from the 1830–1855 industrial period. Outside the village centers the town is spread over about 41 square miles, so houses are scattered along rural roads and ponds.',
  ground:
    'The town sits at roughly 1,027 feet above sea level in the northeastern corner of Worcester County. NOAA normals for the Ashburnham North station show about 48.7 inches of precipitation and 63.5 inches of snow a year, a January mean high of 31 °F and a record low of −21 °F. Upper Naukeag Lake is a spring-fed lake that supplies the Ashburnham & Winchendon Joint Water Authority.',
  landmarks: [
    'Ashburnham Center Historic District (National Register, 1999)',
    'Cushing Academy, a private boarding school',
    'Upper Naukeag Lake',
    'Stevens Library (1890)',
    'Town Hall (1904)',
    'Starting point of the Midstate Trail and Wapack Trail',
  ],
  roads: ['Route 12 (Main Street)', 'Route 101', 'Route 119'],
  permits: [RRP_INTERIOR, RRP_EXTERIOR],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'ashburnham/interior-painting',
  title: 'Interior Painting in Ashburnham, MA | Old Houses',
  description:
    'Interior painting for Ashburnham, MA homes: plaster and trim in Greek Revival houses, lead-safe prep before 1978, and how to plan rooms around winter.',
  h1: 'Interior Painting for Ashburnham Homes',
  lede:
    'Walls, ceilings and trim in a town where a Greek Revival house from the 1840s and a lakeside home built last decade can sit a few miles apart.',
  intro: [
    'Ashburnham Center was listed on the National Register in 1999 as a well-preserved industrial village, and its record counts 189 historically significant buildings, most of them homes or civic buildings. Many of the houses date from the burst of mill-driven growth between 1830 and 1855, and a lot of them are Greek Revival. Behind the clapboards, that usually means plaster walls, wide casings, tall baseboards and a century and a half of paint layers.',
    'This page is about what happens inside those rooms. Old plaster, old trim and old paint call for different preparation than a newer drywall house, and a house on a rural road outside the village has its own habits: a mudroom that takes snow all winter, a woodstove that leaves a film on nearby walls, a cold north bedroom. If you request an estimate through the form on the site, describe the house and its age and the rooms will be planned from there.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading the Walls in a Village-Era House',
      paragraphs: [
        'Plaster over wood lath was the standard wall in Ashburnham’s 19th-century houses, and it behaves differently from drywall. Hairline cracks follow the lath, patches shrink as they dry, and a ceiling that was skim-coated in the 1950s may be hiding a different surface underneath. A good paint job starts with tapping the wall, finding the hollow spots and deciding which areas get repaired and which get reinforced with mesh before any primer goes on.',
        'Trim is the other half of the story. Wide Greek Revival casings and deep baseboards collect decades of paint, which rounds the profiles and fills the detail. Sometimes the right choice is stripping a few feet of the worst trim back to wood; more often it is careful scraping, sanding and filling so the moldings read crisply again under a new coat.',
        'None of this needs to be dramatic. It is simply why two rooms of the same square footage in different houses can take very different amounts of preparation, and why a painter who has not looked at the walls cannot honestly quote them.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Walking Through a Room Before Anyone Opens a Can',
      intro: 'A sensible order of work for a pre-war Ashburnham room, from first look to last coat.',
      steps: [
        {
          title: 'Tap, press and photograph the surfaces',
          desc: 'Knock on plaster to find loose sections, press suspect trim, and photograph cracks so the scope is agreed before work starts.',
        },
        {
          title: 'Decide what counts as lead-safe territory',
          desc: 'If the house predates 1978, the prep plan includes containment, wet scraping and cleanup that fit the rules described below.',
        },
        {
          title: 'Protect the floors, then the furniture',
          desc: 'Wide pine boards and old stair treads scuff easily. Rosin paper or hard protection goes down where the traffic and ladders will be.',
        },
        {
          title: 'Repair, prime and let it cure',
          desc: 'Cracks and nail pops are repaired, stained or bare spots are spot-primed, and patches get time before finish coats so they do not flash.',
        },
        {
          title: 'Cut in trim and ceilings first',
          desc: 'Ceilings and trim go before walls so drips land on surfaces that are still being worked on, not on a finished wall.',
        },
        {
          title: 'Finish coats and a daylight walk-through',
          desc: 'Walk the room with you in natural light, at the time of day you actually use it, and mark anything to touch up.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules for Pre-1978 Ashburnham Rooms',
      intro:
        'Anything built before 1978 may have lead in its paint layers. The federal rule below is why a paid painter should be able to tell you what they do about it.',
      permit: RRP_INTERIOR,
    },
    {
      kind: 'cards',
      heading: 'Interior Problems Particular to This Part of Worcester County',
      intro: 'Elevation, winters and wood heat leave their own marks on paint indoors.',
      items: [
        {
          title: 'Condensation staining near north windows',
          text: 'The town sits around 1,027 feet and January highs average about 31 °F, so cold glass sweats. Mildew freckles along sills and window casings need cleaning and a mildew-resistant primer, not just another coat.',
        },
        {
          title: 'Soot film around woodstoves and fireplaces',
          text: 'Wood heat leaves a greasy gray film on nearby plaster and ceilings. Painting straight over it lets the stain bleed back through, so the area is washed and sealed first.',
        },
        {
          title: 'Mudroom and back-entry scuffing',
          text: 'With about 63 inches of snow in a typical year, back entries take boots, salt and wet coats. A scrubbable finish on those walls and a hard-wearing enamel on trim keep them presentable.',
        },
        {
          title: 'Ceilings stained from old roof or ice dam leaks',
          text: 'A yellow ring on an upstairs ceiling means the leak has to be fixed first. Stain-blocking primer handles the mark afterward but cannot cure the cause.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices for Plaster, Drywall and Woodwork',
      intro: 'What sheen suits which surface in an older house with real winters.',
      columns: ['Surface', 'Sheen to consider', 'Why it works here', 'Watch out for'],
      rows: [
        [
          'Original plaster walls',
          'Flat or matte',
          'Soft sheens hide the slight waves that old plaster always has.',
          'Glossier finishes make every trowel mark and patch visible in raking light.',
        ],
        [
          'Kitchen and bath walls',
          'Satin',
          'Washable and more tolerant of steam in a house with limited ventilation.',
          'Satin shows lap marks if the roller dries between passes.',
        ],
        [
          'Doors, casings and baseboards',
          'Semi-gloss',
          'Stands up to hands, boots and vacuum bumps, and defines the molding profile.',
          'Gloss also highlights sanding scratches, so the prep has to be careful.',
        ],
        [
          'Ceilings',
          'Flat',
          'Hides roller texture and the imperfections of older ceilings.',
          'Bright white on a stained ceiling needs a stain-blocking primer under it.',
        ],
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle Before You Request an Interior Estimate',
      intro: 'Having these answers ready makes a quote far more accurate.',
      items: [
        'About what year the house was built, and whether the paint on trim has ever been stripped.',
        'Which rooms have plaster and which have drywall or paneling.',
        'Whether any child under six or anyone pregnant lives in the home, since that affects lead precautions.',
        'Where leaks, soot or condensation have stained surfaces, and whether the cause is fixed.',
        'Whether stairs, tall stairwells or high ceilings will need scaffolding or extra reach.',
        'Whether you want trim and doors included or only walls and ceilings.',
        'Which rooms you can empty and which need furniture moved by the painters.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How do I paint over cracked plaster in an old Ashburnham house?',
      a: 'Cracks in plaster are normally cleaned out, bridged with tape or mesh, filled and primed before any finish coat. Skipping that step means the crack reappears within a season. Hollow or loose sections need to be reattached or patched, not just covered.',
    },
    {
      q: 'Is my 1940s Greek Revival trim safe to sand?',
      a: 'Not without checking. Houses built before 1978 may carry lead paint, and sanding it dry spreads dust. A paid painter should follow lead-safe work practices, and you can ask for a test of the specific surface first.',
    },
    {
      q: 'Why does the paint on my north bedroom wall keep mildewing?',
      a: 'Usually condensation. Cold exterior walls and windows at this elevation stay below the dew point in winter. Cleaning the mildew, using a mildew-resistant primer and improving air movement all help; paint alone does not fix moisture.',
    },
    {
      q: 'Can rooms near a woodstove be repainted without removing the stain?',
      a: 'The film should be washed off first and the area sealed with a stain-blocking primer. Otherwise the gray comes through the new paint in a few weeks. It is a prep problem, not a color problem.',
    },
    {
      q: 'How should I decide between flat and satin on old walls?',
      a: 'Flat or matte is more forgiving on walls with waves and patches, while satin suits kitchens and baths that get steam and splashes. Many homeowners use flat in living areas and satin or semi-gloss only where washing is expected.',
    },
  ],
  links: [
    {
      label: 'Exterior painting for Ashburnham clapboards and trim',
      href: '/ashburnham/exterior-painting',
      note: 'The outside of the same older house, with its own prep and weather notes.',
    },
    {
      label: 'Cabinet refinishing in Ashburnham kitchens',
      href: '/ashburnham/cabinet-refinishing',
      note: 'If the kitchen is next on the list, see how refinishing differs from wall painting.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'Background reading before you scrape anything built before 1978.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the form to describe your rooms and house age.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'ashburnham/exterior-painting',
  title: 'Exterior Painting in Ashburnham, MA: Snow & Elevation',
  description:
    'Exterior house painting in Ashburnham, MA: clapboard prep, freeze-thaw at 1,000 feet, lakeside humidity and the best weather windows for the job.',
  h1: 'Exterior Painting in Ashburnham, Massachusetts',
  lede:
    'Siding and trim that has to get through about 63 inches of snow, a −21 °F record low and a damp spring at over 1,000 feet.',
  intro: [
    'Paint outdoors in Ashburnham works harder than in most of Massachusetts. The town stands around 1,027 feet above sea level in the northeastern corner of Worcester County, and NOAA’s 1991–2020 normals for the Ashburnham North station show about 48.7 inches of precipitation and 63.5 inches of snow a year, with January highs near 31 °F. That is a lot of freeze-thaw cycles pushing moisture in and out of every joint on a house.',
    'The houses vary as much as the weather. In Ashburnham Center and South Ashburnham there are clapboard homes from the 19th century, often Greek Revival. Out on Route 12, Route 101 and Route 119 and around Upper Naukeag Lake there are farmhouses, capes and newer homes in wood and vinyl. Each needs a different plan, and this page covers what to look for before anyone starts scraping.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'How Weather Takes Paint Off an Ashburnham House',
      intro: 'The failures follow a pattern. Knowing it helps you read an estimate.',
      items: [
        {
          title: 'Ice dams that soak the eaves',
          text: 'With 63 inches of snow in a typical year, roof edges melt and refreeze. The fascia and the top courses of siding stay wet and peel first.',
        },
        {
          title: 'Sun-baked south walls, shaded north walls',
          text: 'South faces blister from heat and UV; north faces stay damp under trees and grow mildew. Each wall may need a different treatment on the same house.',
        },
        {
          title: 'Splash-back at the base of the wall',
          text: 'Snowbanks piled against clapboards soak the bottom boards every thaw. Paint at the first foot above grade usually fails before anything else.',
        },
        {
          title: 'Lake and wooded-lot humidity',
          text: 'Houses near Upper Naukeag Lake or ringed by trees dry slowly. Mildew shows up as black speckling that has to be washed off before painting.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Prep Order for a Clapboard House on Main Street or Beyond',
      intro: 'What a thorough exterior job involves, in sequence.',
      steps: [
        {
          title: 'Wash away mildew and chalk',
          desc: 'Low-pressure washing with a cleaner removes dirt and mildew. High pressure forces water behind clapboards and is avoided.',
        },
        {
          title: 'Scrape only what is loose, using lead-safe methods',
          desc: 'On a house built before 1978, scraping follows the practices in the federal rule below, with ground protection and cleanup.',
        },
        {
          title: 'Replace what paint cannot save',
          desc: 'Soft sills, split clapboards and rotted corner boards are repaired or replaced. Paint over rot only hides it for a season.',
        },
        {
          title: 'Prime bare wood and stained areas the same day',
          desc: 'Raw wood is primed promptly so it does not weather. Knots and tannin stains get a stain-blocking coat.',
        },
        {
          title: 'Caulk joints that move, not those that breathe',
          desc: 'Trim joints and window returns are caulked with flexible products, but clapboard bottoms are left open so the wall can dry.',
        },
        {
          title: 'Two finish coats, trim last',
          desc: 'Body color goes on first, then trim, doors and sash, with coats timed for the day’s temperature and dew point.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping Rules That Apply to Older Ashburnham Houses',
      intro:
        'A lot of the town’s housing predates 1978. This is the federal rule that governs paid exterior paint work on those homes.',
      permit: RRP_EXTERIOR,
    },
    {
      kind: 'compare',
      heading: 'Siding Types Around Ashburnham and What Each Needs',
      intro: 'Matching the preparation to the material is most of the job.',
      columns: ['Siding', 'Typical home', 'Prep emphasis', 'Common issue'],
      rows: [
        [
          'Wood clapboard',
          'Greek Revival and older farmhouses in the village centers',
          'Scrape, sand, spot-prime, replace soft boards',
          'Peeling at the butt joints and the lowest course.',
        ],
        [
          'Wood shingles',
          'Capes and cottages, often near the lake',
          'Wash, check for curling, stain or paint with a breathable product',
          'Moss and mildew on shaded sides.',
        ],
        [
          'Cedar or fir trim on vinyl-sided homes',
          'Newer houses with vinyl walls',
          'Paint trim and fascia only; clean vinyl but leave it unpainted unless rated',
          'Trim fails while the vinyl looks fine.',
        ],
        [
          'T1-11 or plywood siding',
          'Mid-century and later outbuildings, garages',
          'Seal edges and check for delamination',
          'Water entering at the bottom edge.',
        ],
      ],
    },
    {
      kind: 'seasons',
      heading: 'The Realistic Painting Window at 1,000 Feet',
      intro: 'Cold arrives early here, so the working season is shorter than closer to Boston.',
      items: [
        {
          title: 'Black fly weeks, late May and June',
          text: 'Walls have dried out from the thaw and nights are warm enough for most paints. Black fly and pollen season is a nuisance but not a barrier.',
        },
        {
          title: 'Dependable midsummer stretch',
          text: 'The most dependable stretch. Follow the shade around the house so paint is not applied onto hot surfaces in full sun.',
        },
        {
          title: 'Cool nights of early autumn',
          text: 'Still workable, with cooler nights. Watch overnight lows and dew, since paint needs several hours at its minimum temperature to cure properly.',
        },
        {
          title: 'November through April',
          text: 'Planning season. Walk the house after the thaw to see what winter did, and book spring work early.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Sign for Exterior Work in Ashburnham',
      intro: 'Questions that separate a real prep plan from a quick coat.',
      items: [
        'Is the firm certified under the EPA lead-safe rule if the house was built before 1978?',
        'Will the quote list scraping, priming and replacement of damaged boards separately?',
        'How will the base of the wall and the lowest course be handled?',
        'What temperature and dew point limits apply to the days they paint?',
        'How will shrubs, a woodpile and stored snow-removal gear be protected?',
        'Are the gutters, fascia and soffits included in the scope?',
        'What cleanup is planned on the lawn, driveway and garden beds?',
      ],
    },
  ],
  faqs: [
    {
      q: 'When is the best time to paint the outside of a house in Ashburnham?',
      a: 'Usually late spring through early fall, when daytime temperatures stay above what the paint needs and nights do not fall too low. Because the town is over 1,000 feet up, the season tightens at both ends compared with lower parts of Massachusetts.',
    },
    {
      q: 'Why does the bottom row of my clapboards peel every year?',
      a: 'Snow piled against the house soaks the lowest boards through the thaw. Moving snow away from the wall, adding a gap above grade and repainting after the board dries all reduce it.',
    },
    {
      q: 'Can I paint vinyl siding on a house near Upper Naukeag Lake?',
      a: 'It is usually best to clean it and paint only the trim. Painting vinyl needs paint suited to it and in a color of similar or lighter tone, or it can warp from heat. Ask the painter what they recommend for your siding.',
    },
    {
      q: 'Do I need a certified painter for my 1850s Ashburnham Center house?',
      a: 'If you hire a paid painter to disturb paint on a pre-1978 home, federal rules require the firm to be certified in lead-safe work practices. Ask for the certification before you sign.',
    },
    {
      q: 'Is it worth replacing rotted trim before painting?',
      a: 'In most cases, yes. Paint cannot hold on soft wood, and covering rot only buys a short time. Replacing or repairing the board first is what makes the paint last.',
    },
  ],
  links: [
    {
      label: 'Interior painting for Ashburnham plaster and trim',
      href: '/ashburnham/interior-painting',
      note: 'Inside the same older house, where lead-safe prep also matters.',
    },
    {
      label: 'Commercial painting on Main Street and the highway corridors',
      href: '/ashburnham/commercial-painting',
      note: 'Storefront and building exteriors for local business owners.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'Paint types that hold up to freeze-thaw.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the online form to describe your siding and house age.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'ashburnham/cabinet-refinishing',
  title: 'Cabinet Refinishing in Ashburnham, MA Kitchens',
  description:
    'Kitchen cabinet refinishing for Ashburnham, MA: farmhouse face-frame cabinets, wood-stove kitchens, refinish versus replace, and how to prep greasy doors.',
  h1: 'Cabinet Refinishing for Ashburnham Kitchens',
  lede:
    'Painted or stained cabinet doors and frames, planned around the kitchens you actually find in farmhouses, capes and lake-area homes.',
  intro: [
    'In a town where the oldest houses date to the 19th century and newer ones are scattered along Route 12, Route 101 and Route 119, kitchens come from many decades. A farmhouse kitchen may have been rebuilt two or three times, with cabinets from different eras sharing one wall. A newer house may have solid but dated oak. Either way the question is the same: is the box worth keeping.',
    'Refinishing keeps the existing cabinet boxes and gives doors, drawer fronts and frames a new finish. It can be a good fit when the layout works and the boxes are sound, and a poor one when they are swollen, sagging or badly planned. This page walks through how to judge which you have, using what a homeowner here can check with a flashlight.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'A Ten-Minute Kitchen Inspection Before You Ask for a Quote',
      intro: 'You can answer most of the refinish-or-replace question yourself.',
      items: [
        'Open every door and check that hinges hold and that doors close flush.',
        'Look inside the sink base for swelling, soft particleboard or water stains.',
        'Run a finger along the door frames near the stove for sticky grease.',
        'Check whether the boxes are solid wood, plywood or veneered particleboard.',
        'Note any peeling laminate or thermofoil on door faces.',
        'Decide whether the layout, including the work triangle and storage, actually suits you.',
        'Check whether the existing finish is oil-based paint, varnish or a factory coating.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Three Routes for a Tired Ashburnham Kitchen',
      intro: 'None is always best. The right one depends on the boxes and the plan.',
      columns: ['Option', 'What changes', 'Good fit', 'Poor fit'],
      rows: [
        [
          'Refinish',
          'Doors, drawer fronts and frames are cleaned, prepped, primed and sprayed or brushed with a new finish.',
          'Solid boxes and a layout you like in an older farmhouse or a 1980s–90s oak kitchen.',
          'Swollen or sagging boxes, or a layout you want to change.',
        ],
        [
          'Reface',
          'New doors and veneer on the frames, with the boxes kept.',
          'When the door style itself is the main complaint.',
          'When the boxes are worn out or moisture damaged.',
        ],
        [
          'Replace',
          'New boxes and doors, often with a new layout.',
          'Failed boxes, a major remodel or a layout rethink.',
          'Sound cabinets in a kitchen that works.',
        ],
      ],
    },
    {
      kind: 'prose',
      heading: 'Why Wood Heat and Cold Winters Matter for Cabinet Finish',
      paragraphs: [
        'Kitchens in this part of Worcester County are often the warmest room in the house, and some include or sit next to a woodstove. Combined with cold exterior walls and about 63 inches of snow a year, that gives cabinets large swings in temperature and humidity. Finishes that cure hard and flex slightly handle that better than thin coats that crack at the edges of door panels.',
        'Cooking grease is the second enemy. Cabinets near the range in a kitchen that has been cooked in for decades hold a film that you may not see. If paint goes on over it, it can fail within months as the grease works up through the coating. Degreasing is the single most important step, and it is worth asking how it will be done.',
        'Bare or stained wood is a different task. Natural oak or maple that you want to stain darker or whiten needs sanding back through the old finish, while painting requires only a good bond. Tell the estimator which look you want before the visit.',
      ],
    },
    {
      kind: 'steps',
      heading: 'What Happens to a Door From Pickup to Hang',
      intro: 'A typical refinishing sequence when doors are removed and finished off the cabinet frames.',
      steps: [
        {
          title: 'Label, remove and bag the hardware',
          desc: 'Every door and drawer front is numbered so it returns to its own opening, and hinges and pulls are bagged with the matching door.',
        },
        {
          title: 'Degrease, then deglaze',
          desc: 'Surfaces are washed with a degreaser and scuffed so the new coating can bond to a slick factory or varnish finish.',
        },
        {
          title: 'Fill, sand and spot-prime',
          desc: 'Dents and old hardware holes are filled, grain on open-pored oak is addressed if you want a smooth finish, and bare spots are primed.',
        },
        {
          title: 'Spray or brush coats in controlled conditions',
          desc: 'Thin coats with proper dry time between them give a harder, smoother result than one heavy pass.',
        },
        {
          title: 'Protect the kitchen while the frames are done in place',
          desc: 'Counters, floors and appliances are covered and masked while the frames are finished where they stand.',
        },
        {
          title: 'Rehang, adjust and walk through',
          desc: 'Doors go back with new bumpers, hinges are adjusted so reveals are even, and you check each opening.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Kitchen Types You Find Around Town',
      intro: 'These are patterns to look for, not a survey of every house.',
      items: [
        {
          title: 'Farmhouse kitchens rebuilt in stages',
          text: 'Cabinets from different decades, mismatched door styles and a wall that was moved. Refinishing can tie them together, but check old boxes for sag.',
        },
        {
          title: 'Dated oak in newer homes',
          text: 'Solid oak boxes with honey-colored finish are good candidates, since the structure is sound and only the color is dated.',
        },
        {
          title: 'Camp and lake-area kitchens',
          text: 'Smaller kitchens with pine or knotty paneled cabinets, sometimes with limited ventilation. Knots may bleed through, so sealer matters.',
        },
        {
          title: 'Peeling laminate faces on old boxes',
          text: 'Peeling faces can often be replaced with new doors on the old boxes rather than painted over, so ask about that first.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Sanding When Old Cabinets Sit in a Pre-1978 Home',
      intro:
        'Cabinets in an older home may have many coats of paint under the top one. This is the federal rule that applies to paid work that disturbs it.',
      permit: RRP_CABINET,
    },
  ],
  faqs: [
    {
      q: 'Can my farmhouse kitchen cabinets be refinished if they are very old?',
      a: 'Often yes, if the boxes are solid and the doors are not warped or split. Old paint layers may include lead in a pre-1978 house, so the sanding has to be done with lead-safe methods. Ask before the work starts.',
    },
    {
      q: 'How do I know if cabinet boxes are too far gone to refinish?',
      a: 'Look for swollen particleboard under the sink, sagging shelves and loose frames. If the structure is failing, a new finish only covers the problem, and replacement is usually the better choice.',
    },
    {
      q: 'Will painted cabinets chip near the woodstove or range?',
      a: 'Any finish can chip over time, but good prep, a bonding primer and a hard cured topcoat reduce it. The biggest cause of early failure is grease left on the surface before painting.',
    },
    {
      q: 'Can I keep the natural wood look instead of painting?',
      a: 'In many cases, yes. Stain and clear coats are an option, but they require sanding through the old finish and matching the wood species, so it is a different process from painting.',
    },
    {
      q: 'Should cabinet hardware be replaced when the doors are refinished?',
      a: 'It is a good time to. New pulls and hinges change the look and the function, and it avoids drilling new holes in a freshly finished door. Bring your chosen hardware to the estimate if you can.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer comparison before you commit to either route.',
    },
    {
      label: 'Interior painting for the rest of the Ashburnham house',
      href: '/ashburnham/interior-painting',
      note: 'Walls and trim around the kitchen often get done together.',
    },
    {
      label: 'Paint finishes and textures explained',
      href: '/blog/paint-finishes-textures-guide',
      note: 'Sheen choices for cabinet doors and nearby walls.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your kitchen layout and cabinet material in the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'ashburnham/commercial-painting',
  title: 'Commercial Painting in Ashburnham, MA',
  description:
    'Commercial painting for Ashburnham, MA businesses: Main Street storefronts, Route 12 and 101 buildings and school spaces, scheduled around operations.',
  h1: 'Commercial Painting for Ashburnham Businesses',
  lede:
    'Storefronts, offices, institutional buildings and shops, painted around the hours when your customers and staff are actually there.',
  intro: [
    'Ashburnham’s commercial and institutional life is small-scale and spread out. Main Street (Route 12) through Ashburnham Center has early 19th-century commercial buildings next to civic landmarks such as the 1890 Stevens Library and the 1904 Town Hall, and there are businesses along Route 101 and Route 119. Cushing Academy, a private boarding school, adds institutional buildings with their own seasonal calendar.',
    'Painting a commercial building here is mostly a scheduling and logistics problem. Owners need to keep a shop open, a class running or an office working, and the building itself may be a century or more old. This page covers how to think about scope, timing and preparation, whether you own a storefront on Main Street or manage a larger property.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting a Building Where People Are Working',
      paragraphs: [
        'The first question is not color, it is access. Which entrances must stay open, which rooms can be closed for a day, and where do deliveries come in? A written schedule that matches your business hours avoids most disputes. For a small shop, that may mean doing the sales floor on two Mondays and the back room midweek.',
        'Odor and dust are the second concern. Low-odor paints, containment of sanding dust and ventilation plans let a retail or office space reopen the next morning. If the business serves children or older adults, say so when you request an estimate, because the precautions change.',
        'Finally, the paint itself. Retail walls take scuffs at cart height, offices need washable finishes at desks and corridors, and restaurant or service areas need finishes that tolerate cleaning. Matching the product to the use matters more than the brand name.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types You Might Be Painting in Town',
      intro: 'Each needs a different plan, whatever its size.',
      items: [
        {
          title: 'Early 19th-century storefronts on Main Street',
          text: 'The Ashburnham Center record notes early commercial buildings on Main Street. Wood trim, old windows and possible lead layers shape the prep.',
        },
        {
          title: 'Shop below, tenants upstairs',
          text: 'The shop below and the tenants above may have different schedules and different legal rules, so coordinate both.',
        },
        {
          title: 'Roadside buildings on Routes 12, 101 and 119',
          text: 'Exposed to plow spray and wind. Metal siding, block and wood each need a suitable coating system.',
        },
        {
          title: 'Dormitory halls and classrooms',
          text: 'Corridors, dormitory-style rooms and common areas are best painted when students are away, with hard-wearing coatings in traffic areas.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Details Worth Putting in Writing for a Business Job',
      intro: 'Clear scope prevents surprises when the work is on a deadline.',
      items: [
        'Working hours, including whether evening or weekend work is expected.',
        'Which areas must remain open to customers or staff each day.',
        'Product type, sheen and VOC level for each room type.',
        'How furniture, shelving and inventory will be moved and who is responsible.',
        'How signage, windows, awnings and light fixtures will be protected.',
        'What happens if weather or a delivery delays an exterior day.',
        'How the final walk-through and touch-ups will be handled.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Rules for Older Buildings With Children or Apartments',
      intro:
        'Many Main Street buildings are older than 1978. Most commercial space is outside this federal rule, but some uses are not.',
      permit: RRP_COMMERCIAL,
    },
    {
      kind: 'seasons',
      heading: 'Painting a Commercial Property Around Local Business Cycles',
      intro: 'Weather, school terms and tourist traffic all shape the calendar.',
      items: [
        {
          title: 'Quiet retail weeks in January',
          text: 'Good for interior work in shops and offices, when foot traffic is lower. Keep heat steady so coatings cure.',
        },
        {
          title: 'Exterior booking rush after mud season',
          text: 'Exterior work picks up once nights warm up. Book early, since the usable outdoor season at this elevation is shorter than in eastern Massachusetts.',
        },
        {
          title: 'Summer school break',
          text: 'For institutional spaces, this is the main window for classrooms, halls and common areas while buildings are quiet.',
        },
        {
          title: 'Trail-visitor weeks in October',
          text: 'A last window for exterior finish before cold nights. Trails, including the start of the Midstate Trail, bring visitors in autumn, so plan storefront work with that in mind.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Exterior Coating Choices for Roadside Commercial Buildings',
      intro: 'A simple comparison for owners deciding what the building needs.',
      columns: ['Substrate', 'Typical prep', 'Coating approach', 'Watch for'],
      rows: [
        [
          'Painted wood siding and trim',
          'Scrape, spot-prime, repair rot',
          'Primer plus two coats of exterior acrylic',
          'Peeling where snow banks against the wall.',
        ],
        [
          'Concrete block',
          'Clean, patch cracks, apply block filler if needed',
          'Masonry primer and elastomeric or acrylic topcoat',
          'Efflorescence from moisture moving through.',
        ],
        [
          'Metal siding and doors',
          'Remove rust, prime bare metal',
          'Rust-inhibitive primer and direct-to-metal topcoat',
          'Rust at fasteners and bottom edges.',
        ],
        [
          'Interior drywall in public areas',
          'Patch, prime, scuff',
          'Scrubbable eggshell or satin',
          'Scuffs at cart and chair height.',
        ],
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a store on Main Street in Ashburnham stay open while it is painted?',
      a: 'Often yes, if the work is done in zones and at agreed hours. Low-odor products, dust control and a clear schedule let many small shops stay open. Discuss which areas must stay accessible when you request an estimate.',
    },
    {
      q: 'How should I plan painting for a school or institutional building?',
      a: 'Schedule it around the academic calendar, using breaks when rooms are empty. Hard-wearing coatings in corridors and common areas last longer, and ventilation time before students return should be built into the plan.',
    },
    {
      q: 'Does the lead-safe rule apply to my office building?',
      a: 'The federal rule applies to housing and child-occupied facilities built before 1978, which includes some daycare spaces and apartments within buildings. A standard office is generally outside it, but good dust control is sensible anyway.',
    },
    {
      q: 'What coating works for a roadside building that gets plow spray?',
      a: 'It depends on the substrate. Wood needs a good primer and acrylic topcoat, block needs masonry primer, and metal needs rust-inhibitive primer. The prep matters more than the topcoat.',
    },
    {
      q: 'How early should I book an exterior commercial job in Ashburnham?',
      a: 'Early. The usable outdoor season is shorter at this elevation, and good weeks fill quickly. Starting conversations in late winter gives time to plan the scope and the schedule.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'A broader planning guide for owners and managers.',
    },
    {
      label: 'Exterior painting in Ashburnham',
      href: '/ashburnham/exterior-painting',
      note: 'Siding, trim and weather notes that also apply to storefronts.',
    },
    {
      label: 'Interior painting in Ashburnham',
      href: '/ashburnham/interior-painting',
      note: 'For apartments above a shop or an office fit-out.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Use the form to share your building type and schedule limits.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const ashburnhamHub: LocalPage = {
  key: 'ashburnham',
  title: 'Painting Contractor in Ashburnham, MA',
  description:
    'Painting in Ashburnham, MA: interior, exterior, cabinet refinishing and commercial work for a high-elevation town with 19th-century village homes.',
  h1: 'Painting Services in Ashburnham, Massachusetts',
  lede:
    'A guide to painting in a hill town of about 41 square miles, from Ashburnham Center’s Greek Revival streets to homes scattered around Upper Naukeag Lake.',
  intro: [
    'Ashburnham covers roughly 41 square miles in the northeastern corner of Worcester County, with a population of 6,315 in the 2020 count. It has a compact historic core in Ashburnham Center, a second village at South Ashburnham, and a lot of rural road frontage along Routes 12, 101 and 119. Painting needs vary accordingly, and so do the conditions the paint has to survive.',
    'This page is the starting point. It explains what makes the town different for painting and points you to the page for the service you need. When you are ready, the free estimate form on the site is the way to reach Mass Painters Pro.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What Sets a Hill Town Apart for Paint',
      paragraphs: [
        'Think of Ashburnham as a place where winter sets the rules. A coat of paint on a farmhouse here spends months wet, frozen or buried against a snowbank, and the town’s elevation means spring arrives late. Owners who plan around that, rather than copying a schedule from a coastal suburb, tend to get paint that lasts.',
        'The practical result is a shorter outdoor season, a heavier emphasis on prep, and a need to think about moisture indoors as well. A painter who has worked mostly in warmer parts of the state may underestimate how much that matters, so ask direct questions about local conditions before you agree to a date.', 'Ashburnham is also spread out. Homes along Route 12, Route 101 and Route 119, houses near Upper Naukeag Lake and the village streets around Cushing Academy each have different exposure, tree cover and access, which is why a site visit counts for more here than a quote built from a photo.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Which Ashburnham Page Answers Your Painting Question',
      intro: 'Each page below answers a different set of local concerns.',
      items: [
        {
          title: 'Hand-plastered rooms, deep casings',
          text: 'Plaster, wide trim and lead-safe prep in the town’s older houses. See the interior page.',
        },
        {
          title: 'Clapboards, snow and a short season',
          text: 'Clapboards, snow, ice dams and a short season. See the exterior page.',
        },
        {
          title: 'Cabinet doors, frames and drawer fronts',
          text: 'Farmhouse kitchens, oak from newer homes and wood-heat grease. See the cabinets page.',
        },
        {
          title: 'Shops, roadside buildings and campuses',
          text: 'Main Street storefronts, roadside buildings and institutional spaces. See the commercial page.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Year of Painting Decisions in Ashburnham',
      intro: 'A rough calendar for homeowners and owners of buildings.',
      items: [
        {
          title: 'Deep winter in the hill town',
          text: 'Interior projects, planning and booking. Walk the house for moisture stains once the heat has been on for weeks.',
        },
        {
          title: 'After the Ashburnham thaw',
          text: 'Inspect siding and trim after the thaw and schedule exterior work for late spring.',
        },
        {
          title: 'High-summer exterior stretch',
          text: 'The best stretch for exterior work and for ventilated interior jobs.',
        },
        {
          title: 'Leaf season before the stove lights',
          text: 'A last exterior window, plus interior work before the heating season.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Ashburnham Center and the Village Houses',
      paragraphs: [
        'The Ashburnham Center Historic District was listed on the National Register in 1999 and covers about 215 acres, bounded roughly by Main Street, Proctor Street and Chapel Street. It includes 189 historically significant buildings, mostly homes and civic buildings, many of them Greek Revival from the 1830–1855 industrial period.',
        'National Register listing is honorary and does not by itself set rules for private owners. Still, many owners choose historically sympathetic colors and careful trim repair, and the lead-safe rules for older homes apply regardless of listing.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions That Help You Choose a Painter Here',
      intro: 'Useful for any service, not only one.',
      items: [
        'Do they ask the age of the house before quoting?',
        'Can they explain their lead-safe plan for a pre-1978 building?',
        'Is surface preparation listed as its own item in the estimate?',
        'Do they discuss weather limits for exterior work in the local climate?',
        'Is the scope written down, including what is not included?',
        'Do they explain how the work will be scheduled around your life or business?',
      ],
    },
    {
      kind: 'permit',
      heading: 'The Federal Lead Rule Behind Older Ashburnham Houses',
      intro: 'A short summary of the rule that applies to most pre-1978 painting jobs.',
      permit: RRP_HUB,
    },
  ],
  faqs: [
    {
      q: 'What kinds of painting does Mass Painters Pro offer in Ashburnham?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page on this site with notes specific to the town, and you can request a free estimate through the online form.',
    },
    {
      q: 'Why is the painting season shorter in Ashburnham than near Boston?',
      a: 'The town is over 1,000 feet above sea level and cold nights arrive earlier in fall and stay later in spring. Paint needs minimum temperatures to cure, so the practical outdoor window narrows.',
    },
    {
      q: 'Does National Register listing stop me from changing my house color?',
      a: 'Listing on the National Register is an honor and does not by itself restrict private owners. Local rules are separate, so check with the town if you are unsure about your property.',
    },
    {
      q: 'How do I ask for an estimate?',
      a: 'Use the online form on the contact page. Describe the property, the age of the building and the rooms or surfaces involved, and attach any photos you have.',
    },
    {
      q: 'Which page should I read first if I have an old house?',
      a: 'Start with the interior and exterior pages for Ashburnham. Both cover lead-safe preparation, plaster and clapboard issues common in houses built before 1978.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Ashburnham',
      href: '/ashburnham/interior-painting',
      note: 'Plaster, trim and winter moisture indoors.',
    },
    {
      label: 'Exterior painting in Ashburnham',
      href: '/ashburnham/exterior-painting',
      note: 'Siding, snow and the short outdoor season.',
    },
    {
      label: 'Cabinet refinishing in Ashburnham',
      href: '/ashburnham/cabinet-refinishing',
      note: 'Kitchen cabinet options for older and newer homes.',
    },
    {
      label: 'Commercial painting in Ashburnham',
      href: '/ashburnham/commercial-painting',
      note: 'Storefronts, roadside buildings and institutions.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'The online form is the way to start.',
    },
  ],
};

export const ashburnhamPages: LocalPage[] = [interior, exterior, cabinets, commercial];
