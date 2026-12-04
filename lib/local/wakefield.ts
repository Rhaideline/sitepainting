import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * WAKEFIELD, MA — research sheet.
 *
 * Sources consulted: Wikipedia "Wakefield, Massachusetts" (ZIP 01880, 7.9 sq mi
 * total area, Lake Quannapowitt, Rattan Works founded 1856, Route 128 built along
 * the north edge by 1958, Lucius Beebe Memorial Library 1923, Town Hall at
 * 1 Lafayette Street, Pleasure Island closed 1969 and now Edgewater Park);
 * NPS NRHP listings for the Common District and Wakefield Park district (1990)
 * and the Church-Lafayette Streets Historic District; the EPA Renovation, Repair
 * and Painting program page (opened). The town site (wakefieldma.gov), mass.gov
 * lead pages and the MHC town report refused automated access, so no local
 * historic commission rule and no state lead statute text are listed.
 */

const EPA_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — Renovation, Repair and Painting program',
  rules: [
    'EPA’s RRP Rule requires that anyone paid to perform work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978 be certified, and that their employees be trained.',
    'EPA says about three-quarters of the homes in the United States built before 1978 still contain some lead-based paint, and that a renovation, repair or painting project in such a home can easily create dangerous lead dust.',
    'In general the rule does not apply to homeowners working on their own pre-1978 home, but it does apply if you rent all or part of the home, run a childcare center there, or buy, renovate and sell homes for profit.',
    'EPA recommends that homeowners hire a lead-safe certified contractor, and lists Massachusetts among the states authorized to run their own version of the program.',
  ],
};

const EPA_INT: PermitFact = {
  authority: 'EPA Renovation, Repair and Painting Rule (interior work)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — RRP program page',
  rules: [
    'For a paid interior job in a house built before 1978, EPA says the contractor must be certified and the workers trained in lead-safe methods.',
    'The agency points out that about three-quarters of American homes from before 1978 still hold some lead-based paint, so sanding a bedroom door frame can raise real dust.',
    'A homeowner doing the work in their own house is generally outside the rule; a landlord, a childcare operator or a house flipper is not.',
    'EPA’s advice for owners is simply to hire a lead-safe certified firm, and it notes that Massachusetts runs its own authorized program.',
  ],
};

const EPA_EXT: PermitFact = {
  authority: 'EPA RRP Rule (exterior scraping and sanding)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — RRP program page',
  rules: [
    'EPA treats paid work that disturbs painted surfaces on pre-1978 buildings as regulated, whether the surface is a porch rail or a clapboard wall.',
    'Certified firms and trained workers are the requirement; the agency recommends owners choose lead-safe certified contractors.',
    'Exterior scraping can drop paint chips into soil and onto walkways, which is why the agency says such projects can easily create dangerous lead dust.',
    'Owners working on their own pre-1978 homes are generally exempt, but rental owners, home daycare operators and people renovating to resell are covered.',
  ],
};

const EPA_CAB: PermitFact = {
  authority: 'EPA RRP Rule (cabinets and built-ins)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — RRP program page',
  rules: [
    'Sanding or stripping the painted surfaces of kitchen cabinets and built-ins in a pre-1978 home counts as disturbing painted surfaces under EPA’s rule.',
    'Paid contractors doing that work must be certified, with workers trained, according to the EPA program page.',
    'The page states that a large share of pre-1978 homes still contain some lead-based paint.',
    'Homeowners on their own property are generally excluded, though rentals, childcare centers in the home and for-profit flips are not.',
  ],
};

const EPA_COM: PermitFact = {
  authority: 'EPA RRP Rule (pre-1978 homes and childcare spaces)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — RRP program page',
  rules: [
    'The EPA rule is written for homes, childcare facilities and preschools built before 1978, not for every commercial building.',
    'Where it does apply, paid painters must be certified and their employees trained in lead-safe work practices.',
    'A building that mixes apartments above shops, or houses a daycare, is the kind of property where the question is worth asking early.',
    'EPA recommends choosing a lead-safe certified contractor, and lists Massachusetts among states authorized to run their own program.',
  ],
};

const EPA_HUB: PermitFact = {
  authority: 'EPA RRP program (summary for Wakefield owners)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov — RRP program page',
  rules: [
    'EPA requires certification and trained workers for paid jobs that disturb painted surfaces in housing built before 1978.',
    'The agency says roughly three-quarters of pre-1978 American homes retain some lead-based paint.',
    'Owners doing their own work are generally outside the rule, while landlords and flippers are not.',
    'Massachusetts is listed as a state authorized to run its own version of the program.',
  ],
};

export const wakefieldProfile: CityProfile = {
  slug: 'wakefield',
  county: 'Middlesex County',
  zips: ['01880'],
  areas: ['Wakefield Square and the Common District', 'Greenwood', 'Montrose', 'Woodville', 'West Side', 'East Side near Edgewater Park'],
  housing:
    'Wakefield grew from a village called South Reading into a manufacturing town after the railroad arrived in 1844 and Cyrus Wakefield opened the Rattan Works in 1856. That left a layered housing stock: nineteenth-century houses around the Common and the Church-Lafayette Streets area, Colonial Revival and Shingle-style homes in the Wakefield Park district, and a large body of twentieth-century capes, colonials and ranches in Greenwood, Montrose and the outer streets. Treat anything built before 1978 as a possible lead-paint house.',
  ground:
    'Lake Quannapowitt sits beside the center of town and drains toward the Saugus River, so the streets nearest the lake and its feeder areas see more damp air, morning dew and mildew on shaded north walls. The town is only 7.9 square miles in total, with elevation near 98 feet, so there is no real altitude relief: wind, humidity and the freeze-thaw cycle of eastern Massachusetts do the work on paint. Houses beside Route 128 and Interstate 95 also collect road grime.',
  landmarks: [
    'Lake Quannapowitt',
    'The Common District (National Register of Historic Places, 1990)',
    'Church-Lafayette Streets Historic District',
    'Wakefield Park district (Colonial Revival and Shingle styles)',
    'Lucius Beebe Memorial Library (1923)',
    'Wakefield Town Hall, 1 Lafayette Street',
    'Edgewater Park, former site of Pleasure Island',
  ],
  roads: ['Interstate 95 / Route 128', 'Main Street (Route 129)', 'Water Street', 'Albion Street'],
  permits: [EPA_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'wakefield/interior-painting',
  title: 'Interior Painting in Wakefield, MA: Old Houses & Trim',
  description:
    'Interior painting for Wakefield MA homes: plaster, woodwork and lead-safe rules for pre-1978 houses, from the Common District to Greenwood.',
  h1: 'Interior Painting in Wakefield, Massachusetts',
  lede:
    'Walls, ceilings and woodwork prepared for what Wakefield houses are made of, from rattan-era Victorians to Greenwood capes.',
  intro: [
    'Wakefield began as South Reading, a farming village, and became a factory town once the railroad came through in 1844 and Cyrus Wakefield started the Rattan Works in 1856. The houses that followed fill several eras at once. A painter can step from a nineteenth-century house near the Common into a Greenwood cape and find two different ideas of what a wall is.',
    'This page is about the rooms inside those houses. It covers the surfaces you are likely to meet, why woodwork takes longer than walls, what the federal lead rule says about homes built before 1978, and the questions worth asking before you accept any estimate. There are no prices or schedules here, only background you can hold up against a proposal.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading the Walls in a Wakefield Rattan-Era House',
      paragraphs: [
        'Houses from the town’s manufacturing years, especially around the Common and along the Church and Lafayette Street area, often have plaster over wood lath. Plaster that is sound takes paint beautifully. It also hairlines at corners and over door heads as a building settles, and decades of repainting leave a thick film that rounds over the edges of old repairs.',
        'The useful step is to tap along cracks and ceiling stains and listen. Hollow plaster is cut back and re-secured before any primer goes on, because paint cannot hold a loose patch. Ceilings under old bathrooms and roof valleys deserve a stain check first; a brown ring that returns after painting is a leak, not a paint failure.',
        'Many Wakefield houses were also altered, with kitchens pushed out, attics finished and porches enclosed. In those rooms plaster meets drywall, and the two absorb paint differently. Priming the repairs and bare board separately keeps the sheen even when low sun crosses the wall.',
      ],
    },
    {
      kind: 'steps',
      heading: 'The Order a Careful Wakefield Room Gets Painted In',
      intro: 'Sequence matters more than label. These are the stages to expect, and to ask about in a bid.',
      steps: [
        {
          title: 'Cover and clear',
          desc: 'Floors, radiators, built-ins and furniture that cannot leave are protected before any sanding or scraping begins.',
        },
        {
          title: 'Decide the lead plan first',
          desc: 'If the house predates 1978, the work plan accounts for lead-safe practices before painted surfaces are disturbed.',
        },
        {
          title: 'Repair what is failing',
          desc: 'Cracks, nail pops, loose caulk and old patches are fixed and spot-primed so they do not telegraph through the finish.',
        },
        {
          title: 'Prime and cut in',
          desc: 'Bare spots and stain areas are sealed, then edges and trim lines are cut before the walls are rolled.',
        },
        {
          title: 'Check in side light',
          desc: 'A walk-through with window light raking across the wall reveals roller marks and missed patches that overhead light hides.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Painting a Wakefield House Built Before 1978',
      intro:
        'Much of the older housing near the Common and in the village streets predates the 1978 cutoff. Here is what the federal agency says about paid work in those homes.',
      permit: EPA_INT,
    },
    {
      kind: 'cards',
      heading: 'Where Greenwood and Montrose Houses Show Their Age',
      intro: 'In the twentieth-century capes, colonials and ranches that fill the outer neighborhoods, the same handful of places wear out first.',
      items: [
        {
          title: 'The cape stairwell',
          text: 'A narrow stair takes hands, bags and furniture daily. Scuffs build here fastest, so a harder, washable finish is worth discussing for this one run of wall.',
        },
        {
          title: 'Half-story knee walls',
          text: 'Finished upstairs rooms have slanted ceilings that show roller lines and stain from any roof or window leak. Find the source before painting.',
        },
        {
          title: 'Steamy bathroom and range walls',
          text: 'Cooking residue and steam break down flat paint. Degreasing comes first, and a wipeable sheen is usually the better choice.',
        },
        {
          title: 'Basement stair and bulkhead',
          text: 'Damp masonry pushes paint off in sheets. The moisture has to be understood, or a new coat is a short-lived cover.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Woodwork, Walls and Ceilings: Why They Are Treated Differently',
      intro: 'Each surface in a Wakefield room wants its own prep and its own sheen.',
      columns: ['Surface', 'Typical condition', 'Prep to expect', 'Sheen to discuss'],
      rows: [
        [
          'Plaster walls',
          'Hairline cracks, thick old paint film',
          'Cut back loose areas, patch, prime repairs',
          'Matte or eggshell, which hides waves in old plaster',
        ],
        [
          'Wood trim and doors',
          'Layers of paint, chipped edges, dents',
          'Scrape, sand, fill, spot-prime, caulk gaps',
          'Satin or semi-gloss for wear',
        ],
        [
          'Ceilings',
          'Stains, yellowing, roller lines',
          'Stain block, then full coat',
          'Flat, so lamps do not show every flaw',
        ],
        [
          'Drywall additions',
          'Taped seams, nail pops',
          'Set pops, skim seams, prime bare board',
          'Match the neighboring plaster room',
        ],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Sign for Interior Work in Wakefield',
      intro: 'Put these to every painter who walks your rooms.',
      items: [
        'Was the house built before 1978, and how will the plan handle lead-safe prep?',
        'Which rooms have plaster and which have drywall, and will repairs be primed separately?',
        'How will stains on ceilings be investigated before they are covered?',
        'Who moves furniture, and what is protected in rooms that stay in use?',
        'Is woodwork scraped and sanded, or only painted over its existing film?',
        'Which sheen goes on which surface, and can I see a sample in my own light?',
        'What does the estimate say about touch-up after the final walk-through?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Painting Indoors Through a Wakefield Year',
      items: [
        {
          title: 'Indoor work in January',
          text: 'Closed windows and dry heat make indoor work practical, but ventilation is limited, so low-odor products and slower drying matter.',
        },
        {
          title: 'Window-sill marks after thaw',
          text: 'Good for rooms where winter condensation left marks around windows. Fix the cause first, then repaint.',
        },
        {
          title: 'Weeks when the windows can stay open',
          text: 'Open windows speed drying, though humid days near the lake can slow it. Watch the weather, not the calendar.',
        },
        {
          title: 'Before the holidays arrive',
          text: 'A natural time to refresh rooms before guests and holidays, once windows can still be opened for fumes to leave.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Does the lead rule apply to my own home in Wakefield?',
      a: 'EPA’s rule generally does not apply to homeowners working on their own pre-1978 home, but it does apply if you rent out part of it, run a childcare there or renovate to sell for profit. EPA recommends hiring a lead-safe certified contractor either way.',
    },
    {
      q: 'Is it normal for a century-old Wakefield house to have cracked plaster?',
      a: 'Yes. Plaster over lath moves as a building settles, so hairlines at corners and above doors are common. They can be repaired, though a crack that keeps reopening can point to movement or moisture worth checking.',
    },
    {
      q: 'Can interior walls be painted while we still live in the house?',
      a: 'Usually, one or two rooms at a time. The practical limits are fumes, furniture and access to bathrooms and kitchen, so it helps to agree on room order and protection before the work begins.',
    },
    {
      q: 'Why does the ceiling stain keep coming back through new paint?',
      a: 'Because the stain is moisture from a leak or condensation, not a paint problem. Paint only hides it briefly. Find and fix the source, let the area dry, then block and repaint.',
    },
    {
      q: 'Should I match the trim color when I repaint only the walls?',
      a: 'Not always. Fresh walls can make old trim look tired, so many owners freshen the woodwork too. Your estimate should say clearly whether trim, doors and baseboards are included.',
    },
  ],
  links: [
    {
      label: 'Wakefield exterior painting',
      href: '/wakefield/exterior-painting',
      note: 'The outside of the same older houses, with lake humidity and freeze-thaw in mind.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A wider look at what pre-1978 paint means for a project.',
    },
    {
      label: 'Complete guide to interior painting in Massachusetts',
      href: '/blog/complete-guide-interior-painting-massachusetts',
      note: 'Room-by-room background on prep, sheens and order of work.',
    },
    {
      label: 'Request a Wakefield estimate',
      href: '/contact',
      note: 'Use the form to describe your rooms and the age of the house.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'wakefield/exterior-painting',
  title: 'Exterior House Painting in Wakefield, MA: Lake Air',
  description:
    'Exterior painting for Wakefield MA houses: lake humidity, mildew, freeze-thaw, old siding and when the painting season really opens.',
  h1: 'Exterior House Painting in Wakefield, MA',
  lede:
    'A look at what lake air, highway grime and New England winters do to siding and trim, and how to judge a paint job against them.',
  intro: [
    'Wakefield is small, about 7.9 square miles, and flat enough that elevation hardly matters. What matters is water. Lake Quannapowitt sits beside the center of town and drains to the Saugus River, so the neighborhoods nearest the lake carry damp morning air that settles on shaded walls. Beyond that, Route 128 and Interstate 95 skirt the town and leave a film of road dust on houses close to them.',
    'Add the freeze-thaw swings of eastern Massachusetts and you have a place where the first sign of a failing paint job is usually a north wall, a window sill or a bottom board. This page is about those weak points, the siding types you meet here, and the questions that show whether a proposal addresses them.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Where a Wakefield Paint Job Starts Failing First',
      intro: 'These four spots tell you more about a house than the color on it.',
      items: [
        {
          title: 'Shady sides and tree-covered walls',
          text: 'Trees and neighboring houses keep these walls damp longer, so mildew and green film show up there first. Cleaning and sometimes a mildew-resistant coating belong in the plan.',
        },
        {
          title: 'Window sills and bottom corners',
          text: 'Water sits on horizontal edges. Peeling there often means bare wood has been taking on moisture for a season or more.',
        },
        {
          title: 'Bottom boards close to the lawn',
          text: 'Splash from rain and snow melt wets the bottom boards. Keeping shrubs and mulch off the siding helps the paint last.',
        },
        {
          title: 'Houses beside the highway',
          text: 'Dust and grime from Route 128 and I-95 can dull a finish and stain the surface; washing before painting is not optional there.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Old Siding on Lake-Side and Common-Side Streets',
      paragraphs: [
        'Around the Common District, the Church-Lafayette Streets area and the Wakefield Park district, the houses date from the town’s industrial rise. Wakefield Park is noted for its Colonial Revival and Shingle styles. Wood clapboard and wood shingles are common on this kind of house, and both reward careful scraping and priming more than a quick second coat.',
        'Many of those houses have been painted so many times that the film is thick and cracking in a pattern called alligatoring. Painting over it only hides the problem for a short while. Proper work removes loose paint to a sound edge, feathers it, primes bare wood and caulks the joints that move.',
        'Shingle walls take more paint and more time than clapboard because of their texture. A proposal for a shingled house that looks just like one for a clapboard house deserves a question.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found Around Wakefield and How Each Takes Paint',
      intro: 'Know what your house is wearing before you judge a quote.',
      columns: ['Siding', 'Common on', 'Main concern', 'What good prep looks like'],
      rows: [
        [
          'Wood clapboard',
          'Older village houses, colonials',
          'Moisture in bottom courses, loose paint',
          'Scrape, sand, prime bare wood, caulk joints',
        ],
        [
          'Wood shingles',
          'Shingle-style and cape houses',
          'Texture soaks up paint, edges curl',
          'Wash, spot-prime, work paint into grooves',
        ],
        [
          'Vinyl',
          'Later renovations and additions',
          'Fading, heat distortion if dark colors are chosen',
          'Wash, use colors within the vinyl maker’s limits',
        ],
        [
          'Aluminum or hardboard',
          'Mid-century remodels',
          'Chalking, swelling at edges',
          'Clean chalk off, seal edges, use a suited primer',
        ],
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping Pre-1978 Paint Outside a Wakefield House',
      intro:
        'Scraping and sanding old exterior paint throws dust into the yard and onto the ground. This is the federal position for paid work on older homes.',
      permit: EPA_EXT,
    },
    {
      kind: 'seasons',
      heading: 'When the Wakefield Painting Window Opens and Closes',
      intro: 'Exterior paint needs dry surfaces and moderate temperatures, and the calendar here is shorter than it seems.',
      items: [
        {
          title: 'Once the walls have dried out',
          text: 'Walls need time to dry after winter and spring rain. Once nights stay mild, paint cures more reliably.',
        },
        {
          title: 'Hot afternoons on sunny walls',
          text: 'Long days help, but painting a hot wall in direct sun makes paint dry too fast. Crews follow the shade around the house.',
        },
        {
          title: 'Dry early-autumn stretch before frost',
          text: 'Often the most comfortable stretch: lower humidity and cooler days. Dew lingers on cool mornings, so start times matter.',
        },
        {
          title: 'After the first hard frost',
          text: 'Most exterior coatings need the temperature to stay above a minimum on the label. Work is usually limited to repairs and planning.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'What Happens to a Wakefield House Before Paint Goes On',
      steps: [
        {
          title: 'Wash the surface',
          desc: 'Mildew, dust and chalk come off so the primer bonds to the house, not to dirt.',
        },
        {
          title: 'Scrape and sand',
          desc: 'Loose paint is taken back to a sound edge, with lead-safe handling where the age of the house calls for it.',
        },
        {
          title: 'Repair wood and caulk',
          desc: 'Rot is cut out and replaced, and open joints are caulked with a flexible product.',
        },
        {
          title: 'Prime bare areas',
          desc: 'Raw wood and patched spots receive a primer made for exterior use.',
        },
        {
          title: 'Apply finish coats',
          desc: 'Trim and siding are coated in the order the weather allows, with dry time respected between coats.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions for Anyone Quoting Your Wakefield Exterior',
      items: [
        'What is my siding, and does the quote describe prep for that material?',
        'How will mildew on shaded walls be treated, not just painted over?',
        'Will rotted boards be replaced, and who decides how many?',
        'Is the house older than 1978, and how will lead-safe practices be handled?',
        'What temperature and dryness limits will be used to decide whether to paint on a given day?',
        'How many coats go on, and is primer included on bare wood?',
        'How will shrubs, windows and the driveway be protected?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Why does mildew keep returning on the north side of my Wakefield house?',
      a: 'That side gets less sun, so it stays damp longer, especially near trees and the lake air. Washing it with a suitable cleaner before painting, trimming plants back and using a mildew-resistant finish all help slow its return.',
    },
    {
      q: 'Is it worth repainting only the trim and not the siding?',
      a: 'Sometimes. If the siding finish is sound, trim and windows take the most abuse and can be redone first. If both are peeling, doing them together avoids visible differences in age and color.',
    },
    {
      q: 'Can I paint over alligatored paint on an old Wakefield house?',
      a: 'It is rarely lasting. The cracked film keeps cracking through a new coat. Removing the loose layers, priming and then painting gives a better and longer result, though it takes more labor.',
    },
    {
      q: 'How do I know when the weather is right for exterior work?',
      a: 'Check the product label for minimum temperatures and ask the painter how morning dew is handled. A good crew will move or delay work on damp or very hot, sunny walls instead of pressing on.',
    },
    {
      q: 'Does the color have to be approved for houses near the Common?',
      a: 'We could not confirm a local review rule from the town’s own pages, so ask Wakefield town hall whether your address falls under any historic review before you pick colors or change materials.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Wakefield',
      href: '/wakefield/interior-painting',
      note: 'Plaster, woodwork and lead-safe prep inside the same houses.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'Background on coatings that hold up through freeze-thaw.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'Why scraping an old exterior needs extra care.',
    },
    {
      label: 'Wakefield painting overview',
      href: '/wakefield',
      note: 'All four services and how they relate in town.',
    },
    {
      label: 'Ask for a Wakefield exterior estimate',
      href: '/contact',
      note: 'Describe your siding and the trouble spots using the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'wakefield/cabinet-refinishing',
  title: 'Cabinet Refinishing in Wakefield, MA: Kitchens by Era',
  description:
    'Cabinet refinishing in Wakefield MA: old painted wood, mid-century kitchens, refinish versus replace, and what a durable finish needs.',
  h1: 'Kitchen Cabinet Refinishing in Wakefield, MA',
  lede:
    'How to decide whether your Wakefield kitchen cabinets can be refinished, what the prep involves and what a lasting finish depends on.',
  intro: [
    'Wakefield kitchens come from several periods. Nineteenth-century houses near the Common were often updated piecemeal over a century. Capes and ranches in Greenwood and Montrose carry cabinets from the mid-twentieth century onward, and later homes have builder-grade boxes. Refinishing is one of the few kitchen projects that suits all of them, because it keeps the boxes and changes the face.',
    'This page explains how to judge your own cabinets: how to tell sound wood from failing, what a spray or brush finish needs underneath it, and where replacing makes more sense than refinishing. It does not quote prices or timing; those come from an in-person look at the kitchen.',
  ],
  sections: [
    {
      kind: 'checklist',
      heading: 'A Ten-Minute Cabinet Inspection in Your Own Kitchen',
      intro: 'Do this before anyone comes to measure.',
      items: [
        'Open each door and drawer: do the hinges hold, and do the boxes sit square?',
        'Press the bottom corners of the sink base: is the wood soft or swollen from past leaks?',
        'Check whether the finish is peeling or only dull around the handles and stove.',
        'Look for cracked joints in face frames or panels that have shrunk away from the frame.',
        'Note whether the doors are solid wood, veneered board or laminate.',
        'Check the layout: does the plan work for how you cook, or are you hoping paint will fix it?',
        'Count the drawers and doors; the number drives the labor.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Old Painted Wood in Pre-War Wakefield Kitchens',
      paragraphs: [
        'In the older houses around the Common District, Church Street and the lake streets, cabinets and built-in pantry cupboards may carry many layers of paint. The first question is age: if the work is older than 1978, the paint may contain lead, and sanding it creates dust. A responsible plan handles that before it touches the surface.',
        'Solid wood from that period is often worth keeping. It is stable, has real joinery and can be stripped back, filled and sprayed or brushed to a smooth enamel. What fails more often is the old finish, which has absorbed years of cooking grease.',
        'Degreasing is the single most skipped step. Paint put onto greasy wood peels at the edges around the range and the handles within a year or two, no matter the brand.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead Safety When Sanding Old Kitchen Cabinets',
      intro:
        'Old cabinet paint is easy to overlook as a lead source. Here is the federal rule that applies to paid work on pre-1978 homes.',
      permit: EPA_CAB,
    },
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: Choosing for a Wakefield Kitchen',
      intro: 'No path is correct for every kitchen. It depends on the boxes, the layout and your budget for disruption.',
      columns: ['Path', 'Best when', 'Watch out for', 'Disruption'],
      rows: [
        [
          'Refinish in place',
          'Boxes are sound and the layout works',
          'Swollen sink bases, worn drawers, hardware holes',
          'Doors removed, kitchen usable most days',
        ],
        [
          'Reface',
          'Boxes are sound but you want a new door style',
          'Cost approaches replacement for large kitchens',
          'Moderate; new doors must be made',
        ],
        [
          'Replace',
          'Boxes are damaged or the layout must change',
          'Plumbing, electrical and flooring may also need work',
          'Highest; kitchen is out of service',
        ],
        [
          'Refinish selected pieces',
          'Only a few doors or the island look worn',
          'Mismatch between old and new faces',
          'Low',
        ],
      ],
    },
    {
      kind: 'steps',
      heading: 'What a Durable Cabinet Finish Is Built On',
      intro: 'The finish is the last layer. These stages come first.',
      steps: [
        {
          title: 'Label and remove',
          desc: 'Doors, drawer fronts and hardware are numbered and taken to a protected place so each returns to its own opening.',
        },
        {
          title: 'Degrease and clean',
          desc: 'Kitchen residue is cut away with a suitable cleaner; this decides whether paint sticks.',
        },
        {
          title: 'Sand and repair',
          desc: 'The surface is scuffed or stripped, dents and old hardware holes are filled and sanded flat.',
        },
        {
          title: 'Prime with a bonding coat',
          desc: 'A primer made for slick or stained wood goes on, since ordinary wall primer can fail on cabinets.',
        },
        {
          title: 'Finish and cure',
          desc: 'Coats of a hard enamel go on with time between them. Cabinets are handled gently while the finish hardens.',
        },
        {
          title: 'Rehang and adjust',
          desc: 'Doors are rehung, hinges tuned so gaps are even, and handles reset or replaced.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'What Greenwood, Montrose and Later Kitchens Usually Need',
      items: [
        {
          title: 'Mid-century oak and birch doors',
          text: 'Heavy grain shows through paint unless filled. Decide in advance whether you want the grain visible or smooth.',
        },
        {
          title: 'Builder-grade laminate or thermofoil',
          text: 'These surfaces need a special bonding primer, and peeling edges mean they may not be worth refinishing.',
        },
        {
          title: 'Open shelving and added pantries',
          text: 'Pieces added later may not match the original boxes in wood or sheen, so plan to treat them all alike.',
        },
        {
          title: 'Tall corner cabinets',
          text: 'Awkward to reach and often missed in a rushed job, but they show in daily use.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Cabinet Work Around a Wakefield Year',
      items: [
        {
          title: 'Muggy midsummer and slow-curing enamel',
          text: 'High humidity can slow the cure of some finishes, so ventilation and patience matter.',
        },
        {
          title: 'Heated winter kitchens',
          text: 'Heated houses are dry, which is usually friendly to finishing, though cold garages used as workspaces are not.',
        },
        {
          title: 'Ahead of Thanksgiving dinner',
          text: 'Allow extra margin; cabinets should not be loaded with dishes while the finish is still hardening.',
        },
        {
          title: 'When a house is going on the market',
          text: 'Painting before listing a house is common, so match the finish quality to the buyer you expect.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can cabinets in a Wakefield house from the 1950s be refinished?',
      a: 'Usually yes, if the boxes are solid and the doors are real wood. The main checks are water damage under the sink and whether the old finish may contain lead, which affects how it is sanded.',
    },
    {
      q: 'Does refinishing my Wakefield cabinets cost less than new ones?',
      a: 'In many cases refinishing costs less, since the boxes stay and there is no demolition. The gap narrows if many doors need replacing or the layout is also changing, so compare the same scope in each estimate.',
    },
    {
      q: 'Will my kitchen be unusable while the cabinets are done?',
      a: 'Typically the doors and drawer fronts leave the house while the boxes are worked on in place. You can usually still use the kitchen in a limited way, but ask how the schedule handles the sink and range.',
    },
    {
      q: 'How long should a refinished cabinet finish hold up?',
      a: 'It depends on preparation, the product and your habits. A degreased, well-primed surface with a hard enamel holds up much better than a quick coat. Ask what prep is included before comparing proposals.',
    },
    {
      q: 'Can I change the color of cabinets from dark stain to white?',
      a: 'Yes, though dark stained wood needs good priming so tannins do not bleed through, and open grain may need filling if you want a smooth look. Both steps should appear in the proposal.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'The wider decision, with trade-offs for each path.',
    },
    {
      label: 'Interior painting in Wakefield',
      href: '/wakefield/interior-painting',
      note: 'Walls and trim to refresh along with the kitchen.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'Background on pre-1978 paint before anything is sanded.',
    },
    {
      label: 'Cabinet refinishing in nearby Cambridge',
      href: '/cambridge/cabinet-refinishing',
      note: 'How older city kitchens compare with Wakefield’s.',
    },
    {
      label: 'Ask about your kitchen',
      href: '/contact',
      note: 'Send photos and a door count through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'wakefield/commercial-painting',
  title: 'Commercial Painting in Wakefield, MA: Occupied Spaces',
  description:
    'Commercial painting in Wakefield MA: downtown storefronts, Route 128 offices and occupied-space scheduling, with notes on older mill-era buildings.',
  h1: 'Commercial Painting for Wakefield, MA Businesses',
  lede:
    'Painting storefronts, offices and shared buildings in Wakefield without shutting the business down.',
  intro: [
    'Wakefield’s commercial life has two centers of gravity. One is the downtown around Wakefield Square, the Common and Main Street, where storefronts and offices sit in buildings from the town’s manufacturing years. The other is the corridor along Route 128 and Interstate 95, which skirts the north and west edges of town and draws offices and light industrial users. Painting is different in each.',
    'This page is about how to plan commercial painting around an open business: what to settle with the property owner, how to sequence work around customers and staff, and what differs between an old brick block and a modern office suite. It does not promise schedules or prices.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Downtown Wakefield: Storefronts Beside the Common',
      paragraphs: [
        'The Common District is listed on the National Register of Historic Places and is a mix of civic, religious and commercial buildings. Storefronts in the surrounding blocks are often in older masonry and wood-trimmed buildings where cornices, window frames and signboards carry decades of paint. Prep there is slow and detailed, and trim work is a large share of the job.',
        'Because the street is walkable and busy, exterior work has to protect the sidewalk and entrances. Ask where scaffolding or lifts will go, whether any permit for the public way is needed and how customers will get past. We could not confirm a local rule on exterior color or materials downtown, so check with the town before choosing a scheme.',
        'Interior work in a shop or restaurant is usually squeezed into closed hours. That favors a plan with staged areas rather than one sweeping job.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle With Your Landlord Before a Wakefield Painter Starts',
      intro: 'Tenants often lose time to questions that should have been answered up front.',
      items: [
        'Who approves colors and finishes, you or the property owner?',
        'Are you required to return the space to a standard color at lease end?',
        'Does the building predate 1978, and has anyone checked for lead paint on trim?',
        'Which hours are available for work: nights, Sundays, or only between customers?',
        'Where can materials be stored overnight without blocking fire exits?',
        'Who coordinates with other tenants if corridors or lobbies are involved?',
        'Does the lease limit odor or noise at certain times?',
      ],
    },
    {
      kind: 'steps',
      heading: 'Sequencing Paint Work in an Open Wakefield Business',
      intro: 'A realistic order of work keeps doors open.',
      steps: [
        {
          title: 'Walk the space at its busiest',
          desc: 'Seeing the place in use reveals traffic paths and noise limits that an empty walk-through misses.',
        },
        {
          title: 'Zone the building',
          desc: 'Areas are split so one section is painted while others stay in service.',
        },
        {
          title: 'Protect fixtures and stock',
          desc: 'Shelving, registers and inventory are covered or moved, and signage is taped for the duration.',
        },
        {
          title: 'Paint in the quiet window',
          desc: 'High-odor or high-traffic surfaces are scheduled for closed hours, with enough ventilation before reopening.',
        },
        {
          title: 'Close out zone by zone',
          desc: 'Each area gets a walk-through and touch-up before the next one starts, so problems are caught early.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Mill-Era Brick, Strip Retail and Route 128 Offices: Three Paint Problems',
      columns: ['Building type', 'Common surfaces', 'Main challenge', 'Planning point'],
      rows: [
        [
          'Older downtown block',
          'Brick, wood trim, cornices',
          'Peeling trim, failed masonry paint',
          'Allow time for scraping, and possible lead handling',
        ],
        [
          'Strip retail and restaurants',
          'Drywall, block, metal doors',
          'Traffic, grease, short closed hours',
          'Night work and washable finishes',
        ],
        [
          'Office suites near the highway',
          'Drywall, ceilings, corridors',
          'Occupied floors, tenant coordination',
          'Weekend or after-hours zoning',
        ],
        [
          'Light industrial and warehouse',
          'Block, steel, concrete floors',
          'Dust, machinery, safety zones',
          'Coordinate with production schedule',
        ],
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Commercial Buildings and Painted Surfaces',
      intro:
        'Some older downtown buildings also housed residents or childcare at some point. EPA’s rule covers certain work in homes and childcare facilities built before 1978.',
      permit: EPA_COM,
    },
    {
      kind: 'cards',
      heading: 'Details Wakefield Business Owners Often Overlook',
      items: [
        {
          title: 'Entry doors and thresholds',
          text: 'Most traffic passes through the front door, so it wears first. Plan a finish that stands up to hands and weather.',
        },
        {
          title: 'Ceiling grids and ductwork',
          text: 'Painting exposed ceilings changes the feel of a space, but masking and overspray control take more effort.',
        },
        {
          title: 'Restroom and kitchen walls',
          text: 'Moisture and cleaners wear paint fast; scrubbable finishes belong here.',
        },
        {
          title: 'Parking-lot lines and curbs',
          text: 'Faded striping makes a property look neglected, and it is often handled with the building exterior.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Business Rhythms That Shape the Wakefield Calendar',
      items: [
        {
          title: 'The December shopping rush',
          text: 'Downtown shops are busiest then, so painting is usually done before or after.',
        },
        {
          title: 'Lakeside events in warm months',
          text: 'Events and foot traffic around the Common and Lake Quannapowitt raise the stakes for exterior work timing.',
        },
        {
          title: 'The slow weeks after New Year',
          text: 'Many businesses slow down, making interior refreshes easier to fit in.',
        },
        {
          title: 'Mild weeks in April and October',
          text: 'The most workable seasons for exterior storefront painting when weather is mild.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Wakefield shop stay open while it is painted?',
      a: 'Often, with planning. Work is split into zones, loud or smelly tasks go into closed hours, and customers are routed around the active area. The details depend on the space and how much of it can be closed off.',
    },
    {
      q: 'Who pays for painting, the tenant or the landlord?',
      a: 'It depends on the lease. Many leases make the tenant responsible for interior finishes and return condition, while the owner handles the exterior. Read the lease and ask the owner in writing.',
    },
    {
      q: 'What should a commercial painting estimate include?',
      a: 'Square footage or area by zone, surface preparation, number of coats, working hours, protection of fixtures, cleanup and who handles touch-up. If any of these is missing, ask for it to be added.',
    },
    {
      q: 'Do older Wakefield storefronts need special handling for peeling paint?',
      a: 'Often yes. Buildings from before 1978 may have lead in old trim paint, so scraping needs a plan. Masonry and wood also need different prep, which a good proposal separates.',
    },
    {
      q: 'Is a city permit needed to put a lift on Main Street?',
      a: 'It can be, if equipment occupies the sidewalk or street. Check with the town about public-way use before planning exterior work on a busy block.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning, scheduling and what to ask a contractor.',
    },
    {
      label: 'Exterior painting in Wakefield',
      href: '/wakefield/exterior-painting',
      note: 'Siding, masonry and weather considerations for the building shell.',
    },
    {
      label: 'Commercial painting in Marlborough',
      href: '/marlborough/commercial-painting',
      note: 'A comparison with another Route 128-area business market.',
    },
    {
      label: 'Wakefield painting overview',
      href: '/wakefield',
      note: 'How all four painting services apply in town.',
    },
    {
      label: 'Describe your building',
      href: '/contact',
      note: 'Use the form to share the property type, size and hours.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const wakefieldHub: LocalPage = {
  key: 'wakefield',
  title: 'Painters in Wakefield, MA: Lake Town Painting Guide',
  description:
    'A Wakefield MA painting guide: lake-damp siding, old rattan-era houses, Greenwood capes and downtown storefronts, with links to each service.',
  h1: 'House and Commercial Painting in Wakefield, MA',
  lede:
    'What painting in Wakefield involves, from the lake neighborhoods to the Common, and where to read more by service.',
  intro: [
    'Wakefield, ZIP 01880, covers 7.9 square miles on the north side of Boston’s suburbs. It was South Reading until 1868, when it took the name of Cyrus Wakefield, whose Rattan Works began in 1856. The railroad came earlier, in 1844, and Route 128 was built along the town’s north edge by 1958. All of that shaped the buildings painters work on today.',
    'This page is the overview. It describes how Wakefield’s houses and business blocks differ from one neighborhood to the next, and sends you to a separate page for each of the four services: interior painting, exterior painting, cabinet refinishing and commercial painting.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'A Lake, a Common and a Town Built in Layers',
      paragraphs: [
        'Lake Quannapowitt gives Wakefield its center. The Common District along its edge was listed on the National Register of Historic Places in 1990 and holds the town hall, library and churches. Nearby are the Church-Lafayette Streets Historic District and the Wakefield Park district, noted for Colonial Revival and Shingle styles. Houses in these areas tend to be older and more detailed.',
        'Away from the center, Greenwood in the south, Montrose along the Lynnfield line and Woodville add later houses, among them capes, colonials and ranches. These are simpler to paint but share a common set of weak points: shaded walls, window sills and kitchens that have not been updated in decades.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Four Painting Jobs, Four Parts of Wakefield',
      intro: 'Each service has its own page. This is how they map to the town.',
      items: [
        {
          title: 'Wakefield rooms: walls, ceilings, woodwork',
          text: 'Plaster, woodwork and lead-safe prep in older houses, and quicker repaints in later capes and colonials.',
        },
        {
          title: 'Siding, trim and lake damp',
          text: 'Lake-damp walls, mildew, old clapboard and shingle, and a short dry-weather season.',
        },
        {
          title: 'Doors, drawer fronts and carcasses',
          text: 'Pre-war painted wood and mid-century kitchens that suit refinishing better than replacement.',
        },
        {
          title: 'Shops, offices and shared buildings',
          text: 'Downtown storefronts around the Common and offices along the Route 128 corridor.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Which Wakefield Neighborhood Needs What',
      columns: ['Area', 'Typical buildings', 'Usual painting concern', 'Start with'],
      rows: [
        [
          'Common District and church streets',
          'Older frame houses, civic buildings',
          'Thick old paint, trim detail, lead',
          'Interior or exterior prep plan',
        ],
        [
          'Lake-side streets',
          'Mixed older and mid-century houses',
          'Damp, mildew, shaded walls',
          'Exterior cleaning and repaint',
        ],
        [
          'Greenwood and Montrose',
          'Capes, colonials, ranches',
          'Worn kitchens, dated finishes',
          'Interior and cabinet refresh',
        ],
        [
          'Downtown and Route 128',
          'Storefronts, offices, light industrial',
          'Occupied space, traffic, hours',
          'Commercial planning',
        ],
      ],
    },
    {
      kind: 'permit',
      heading: 'The One Rule That Applies Across Older Wakefield Housing',
      intro:
        'If your home was built before 1978, one federal rule can shape how painters work, whether the job is a bedroom or a porch.',
      permit: EPA_HUB,
    },
    {
      kind: 'steps',
      heading: 'Choosing Where to Begin on a Wakefield Property',
      steps: [
        {
          title: 'Find the failing surface',
          desc: 'Walk the house and note peeling, stains and cracks; they tell you which service comes first.',
        },
        {
          title: 'Check the house’s age',
          desc: 'Anything built before 1978 changes the prep plan, so settle that before comparing quotes.',
        },
        {
          title: 'Decide inside or out',
          desc: 'Exterior work depends on the weather window, while interior work can follow it at any time of year.',
        },
        {
          title: 'Bundle related rooms',
          desc: 'Walls, trim and cabinets in a kitchen are often worth planning together.',
        },
        {
          title: 'Send the details',
          desc: 'Use the estimate form with photos and the age of the house so the response fits your property.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'What the Calendar Means for Painting in Wakefield',
      items: [
        {
          title: 'Mud-season wait for exteriors',
          text: 'Surfaces need time to dry before exterior painting, while indoor jobs continue as normal.',
        },
        {
          title: 'Damp July air by the lake',
          text: 'Near the lake the air stays damp, which can slow drying on shaded walls.',
        },
        {
          title: 'Crisp fall weeks',
          text: 'Cooler and drier days make it a comfortable time for exterior work before freezing nights.',
        },
        {
          title: 'Wakefield winters favor indoor jobs',
          text: 'Interiors, cabinets and planning take over while outdoor coatings wait for milder weather.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Request a Wakefield Estimate',
      items: [
        'Do you know the approximate year the house was built?',
        'Do you have photos of any peeling, stains or cracks?',
        'Is the job inside, outside, cabinets, or a commercial space?',
        'Would you like trim, ceilings and doors included, or only walls?',
        'Is any part of your property in the Common District or another historic area?',
        'Who else, such as a landlord or tenant, must approve colors or hours?',
      ],
    },
  ],
  faqs: [
    {
      q: 'What painting services are offered in Wakefield, Massachusetts?',
      a: 'Interior painting, exterior painting, cabinet refinishing and commercial painting. Each has its own page for Wakefield, and you request an estimate with the online form.',
    },
    {
      q: 'Which ZIP code covers Wakefield?',
      a: 'Wakefield uses ZIP code 01880. Mention your street and neighborhood in the estimate form, so the work can be considered against the age and style of your house.',
    },
    {
      q: 'Is Wakefield in Middlesex County?',
      a: 'Yes. Wakefield is a Middlesex County town north of Boston, and the same state rules on lead paint and contractor work apply as elsewhere in Massachusetts.',
    },
    {
      q: 'Are the older houses around the Common harder to paint?',
      a: 'Often, because of thick old paint, detailed woodwork and the chance of lead. That adds preparation, not necessarily more coats, so the estimate should spell out the prep clearly.',
    },
    {
      q: 'How do I start a painting project in Wakefield?',
      a: 'Decide which of the four services you need, gather photos and the approximate age of the house, then use the online estimate form. The service pages above explain what to expect for each.',
    },
  ],
  links: [
    {
      label: 'Wakefield interior painting',
      href: '/wakefield/interior-painting',
      note: 'Plaster, trim and lead-safe prep in older rooms.',
    },
    {
      label: 'Wakefield exterior painting',
      href: '/wakefield/exterior-painting',
      note: 'Lake humidity, old siding and the seasonal window.',
    },
    {
      label: 'Wakefield cabinet refinishing',
      href: '/wakefield/cabinet-refinishing',
      note: 'Refinish or replace, and how to tell.',
    },
    {
      label: 'Wakefield commercial painting',
      href: '/wakefield/commercial-painting',
      note: 'Storefronts, offices and occupied-space scheduling.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'The online form is the way to start.',
    },
  ],
};

export const wakefieldPages: LocalPage[] = [interior, exterior, cabinets, commercial];
