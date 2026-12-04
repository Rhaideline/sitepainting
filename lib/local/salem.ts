import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * SALEM, MA.
 *
 * Sources opened for this file:
 *  - en.wikipedia.org Salem, Massachusetts (ZIP 01970, land/water area, harbor, rivers, parks, landmarks)
 *  - epa.gov Renovation, Repair and Painting program page (RRP rule, Massachusetts runs its own program)
 *  - lib/data.ts city entry (home ages and styles)
 * The city site (salemma.gov) could not be opened, so no local historic commission rule is stated as fact.
 */

const RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov, RRP program',
  rules: [
    'EPA’s rule requires anyone paid to do work that disturbs painted surfaces in homes, childcare facilities and preschools built before 1978 to be certified, and their workers to be trained in lead-safe practices.',
    'The page says this includes all firms, even sole proprietorships.',
    'In general the rule does not apply to homeowners doing projects in their own pre-1978 home, but it does apply if the owner rents all or part of the home or runs a childcare center there.',
    'A tenant in a pre-1978 rental can expect the landlord or property management company to follow the rule when work disturbs paint.',
    'EPA recommends that homeowners hire a lead-safe certified contractor, and lists Massachusetts among the states authorized to run their own program.',
  ],
};

const RRP_HUB: PermitFact = {
  authority: RRP.authority,
  sourceUrl: RRP.sourceUrl,
  sourceLabel: RRP.sourceLabel,
  rules: [
    'A pre-1978 date on the house is the trigger: hired work that disturbs old paint then belongs to a certified firm.',
    'Someone painting their own older house is generally left out, except where part of it is rented or used for childcare.',
    'Massachusetts runs its own authorized version rather than leaving it to EPA.',
  ],
};

const RRP_EXT: PermitFact = {
  authority: RRP.authority,
  sourceUrl: RRP.sourceUrl,
  sourceLabel: RRP.sourceLabel,
  rules: [
    'Scraping, sanding or power-washing old paint off the outside of a house built before 1978 is paid work that disturbs painted surfaces, which is exactly what the EPA rule covers.',
    'Firms doing that work must be certified, and the workers must be trained, either as certified renovators or on the job by one.',
    'Owners working on their own pre-1978 house are generally outside the rule, unless they rent part of it or run childcare there.',
    'Massachusetts is on EPA’s list of states authorized to operate their own version of the program.',
  ],
};

const RRP_CAB: PermitFact = {
  authority: RRP.authority,
  sourceUrl: RRP.sourceUrl,
  sourceLabel: RRP.sourceLabel,
  rules: [
    'The rule is tied to paid work that disturbs paint in housing built before 1978, so sanding the old finish on kitchen cabinet doors and frames in an older Salem home falls inside it.',
    'The page also covers property management companies that do or offer this work in older residential buildings.',
    'If you rent out a unit in an older building, the duty to follow the rule sits with you as landlord.',
  ],
};

const RRP_COM: PermitFact = {
  authority: RRP.authority,
  sourceUrl: RRP.sourceUrl,
  sourceLabel: RRP.sourceLabel,
  rules: [
    'EPA’s program covers pre-1978 homes, childcare facilities and preschools, so a daycare or preschool in an older building has to use a lead-safe certified firm for work that disturbs paint.',
    'The page says property management companies that perform or offer this work in a pre-1978 residential building must also be certified.',
    'A commercial storefront with apartments above it is a residential building for this purpose if the apartments predate 1978.',
  ],
};

export const salemProfile: CityProfile = {
  slug: 'salem',
  county: 'Essex County',
  zips: ['01970'],
  areas: [
    'Downtown Salem',
    'Salem Common',
    'Derby Street waterfront',
    'McIntire district',
    'Salem Neck and the Willows',
    'Gallows Hill',
    'Witchcraft Heights',
    'Highland Avenue',
    'North Salem',
    'South Salem',
  ],
  housing:
    'Salem was settled in 1626 and became a city in 1836, so the housing runs from the 1700s through the twentieth century. The McIntire area holds large colonial and Federal-era houses, the Derby Street neighborhood was built mostly in the mid to late 1800s for harbor workers such as sailmakers and carpenters, and the Salem Willows area on the Neck is mostly late-nineteenth-century and early-twentieth-century. The city’s data entry puts the typical home age at 1800s to 1920s, with Federal, Victorian, Colonial and maritime styles.',
  ground:
    'Salem is more water than land: the infobox lists about 8.3 square miles of land against about 10 square miles of water. Salem Harbor, the North River and the South River wrap the city, and Salem Neck, with the Willows and Winter Island, sticks out into the open water. That means salt air, wind-driven spray and constant humidity on exposed siding, and the older houses sit on small lots close to each other and to the street.',
  landmarks: [
    'House of the Seven Gables',
    'Peabody Essex Museum',
    'Salem Maritime National Historic Site',
    'Salem Common',
    'Salem Willows Park',
    'Winter Island and Fort Pickering',
    'Gallows Hill park',
    'Salem State University',
    'Pioneer Village',
  ],
  roads: ['Route 1A', 'Route 114', 'Route 107', 'Derby Street', 'Essex Street', 'Lafayette Street', 'Highland Avenue'],
  permits: [RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'salem/interior-painting',
  title: 'Interior Painting in Salem, MA: Old Plaster & Trim',
  description:
    'Interior painters for Salem MA houses from the 1700s to the 1920s: plaster repair, layered trim, lead-safe prep and rooms done with a plan.',
  h1: 'Interior Painting for Salem, Massachusetts Homes',
  lede:
    'Plaster walls, deep window casings and ceilings that have been painted a dozen times: how interior work gets planned in a city this old.',
  intro: [
    'Salem has been settled since 1626, and a good share of its houses still have the interiors they were built with. Walk into a Federal-era house near the McIntire district, a mid-1800s worker’s house off Derby Street or a late-Victorian house on the Neck and you find the same things: plaster instead of drywall, wide trim with several profiles, tall windows and wood floors that cannot be taped off carelessly. Interior painting here is mostly repair and preparation, with the actual color coming last.',
    'This page is for the person standing in a Salem room trying to decide what the job really involves. It covers what old plaster does, why the trim matters more than the walls, when lead rules come in, and what to ask before you let anyone open a can. Mass Painters Pro takes requests through the free estimate form on this site, and the notes below are meant to make that request more specific.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Reading a Salem Room Before Anyone Picks a Color',
      paragraphs: [
        'The first thing to look at is the surface itself. In a house from the 1800s the walls are usually lath and plaster, and the ceiling may have been skim-coated or papered over more than once. Hairline cracks that follow the lath lines are normal and reappear if they are only painted over. Wider cracks, sagging areas that sound hollow when you tap them and stains in a corner below a bathroom are different problems, and they need a patch or a leak fix first.',
        'Salem sits on a harbor with two rivers, and the air indoors carries that moisture. Bedrooms facing the water and any room on the north side stay damp longer than a living room with sun. Look for peeling near window sills, blistering on exterior walls and a musty smell in closets. Paint applied over damp plaster lets go within a season or two, so a good estimate includes a conversation about where the moisture is coming from.',
        'Ceilings deserve a separate look. High ceilings in older homes mean staging, and old ceiling paint is often chalky. A chalky surface needs to be cleaned and primed, or the new coat simply wipes off with the old one.',
      ],
    },
    {
      kind: 'cards',
      heading: 'What Salem Houses Are Hiding Under the Paint',
      intro: 'These are the conditions that turn a one-weekend idea into a real project in a city with houses this old.',
      items: [
        {
          title: 'Plaster that has been painted over wallpaper',
          text: 'Older Salem houses often have several layers of paper under the paint. The paper holds moisture and lets go in sheets. It has to come off, the glue has to be washed away and the plaster has to be checked before it is primed.',
        },
        {
          title: 'Crown and casings with a dozen coats',
          text: 'Decades of repainting fill the sharp edges of moldings until the profile turns soft and rounded. Stripping selected pieces, or carefully scraping back to a clean edge, brings the detail back and gives the new paint something to hold.',
        },
        {
          title: 'Sash sealed by old paint',
          text: 'Double-hung sash in houses of this age are often stuck from paint buildup. Freeing them means scoring the paint line and working the sash gently. Forcing them cracks old glass.',
        },
        {
          title: 'Floors and fireplaces that cannot be treated like drywall rooms',
          text: 'Original pine and oak floors, tile surrounds and mantels need real protection. Rosin paper and tape are not enough; drop cloths are layered and the mantel is wrapped.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead Paint in Pre-1978 Salem Interiors',
      intro:
        'Nearly every older Salem house has lead somewhere in its paint history, and the federal rule below decides how the sanding and scraping must be done when someone is paid to do it.',
      permit: RRP,
    },
    {
      kind: 'steps',
      heading: 'A Sequence for Repainting a Plastered Room',
      intro: 'The order matters because every step creates the conditions for the next.',
      steps: [
        {
          title: 'Test, then decide how aggressive to be',
          desc: 'On a house this old, assume lead is possible. A test on the trim and wall surfaces tells you whether containment and HEPA cleanup are needed before scraping starts.',
        },
        {
          title: 'Cover the room, not just the floor',
          desc: 'Furniture is moved to the center and wrapped, floors are covered in layers and vents and outlets are protected. Pre-1900 floors get the most careful treatment.',
        },
        {
          title: 'Scrape, patch and cut out the bad plaster',
          desc: 'Loose paint is removed, cracks are opened slightly and filled with a material that flexes, and failed plaster is repaired rather than skimmed over.',
        },
        {
          title: 'Prime the repairs and the stains',
          desc: 'Water stains and patched areas get a stain-blocking primer. Skipping this is why a ghost of the old stain shows up three weeks later.',
        },
        {
          title: 'Caulk the trim gaps, then paint ceilings first',
          desc: 'A flexible caulk closes the joint between casing and plaster, ceilings go on before walls so drips land on surfaces not yet finished, and trim is last.',
        },
        {
          title: 'Walk the room in raking light',
          desc: 'The final check is done with a work light held low against the wall, which shows lap marks and missed patches that daylight hides.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheens and Where They Belong in an Older Salem Interior',
      intro: 'Old walls are rarely flat, so the sheen you choose decides how much of that shows.',
      columns: ['Surface', 'Sheen to consider', 'Why it works', 'Watch out for'],
      rows: [
        [
          'Plaster walls with waves',
          'Flat or matte',
          'Scatters light and hides ripples that a glossier finish would highlight.',
          'Marks easily in hallways and kids’ rooms.',
        ],
        [
          'Ceilings',
          'Flat',
          'Hides roller texture and minor patches.',
          'Bathroom ceilings may need a moisture-resistant formula.',
        ],
        [
          'Window and door casings',
          'Satin or semi-gloss',
          'Wipes clean and shows the molding detail.',
          'Gloss also shows every flaw in the prep.',
        ],
        [
          'Stair rails and doors',
          'Semi-gloss',
          'Takes handling and repeated cleaning.',
          'Needs a hard-curing coating that does not stay tacky.',
        ],
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Book Interior Work in a Salem Home',
      intro: 'A short list that sorts a careful estimate from a quick one.',
      items: [
        'Ask whether the house was built before 1978 and how the contractor handles that, including testing and cleanup.',
        'Point out every room with a stain, a crack or a damp smell, and ask what will be done about each.',
        'Decide if the trim is being repainted or stripped, and in which rooms.',
        'Ask how floors, stair treads and any fireplace tile will be protected.',
        'Confirm that the ceilings are included and whether they need priming first.',
        'If you rent a unit, tell the contractor, because the lead rules treat landlords differently.',
        'Ask how long each coat needs before furniture goes back, especially in rooms facing the harbor where drying is slower.',
        'Request the estimate in writing through the form so the scope is recorded.',
      ],
    },
    {
      kind: 'prose',
      heading: 'Condos, Rentals and Students: A Different Kind of Salem Job',
      paragraphs: [
        'Salem State University and the downtown apartment market mean a large number of rooms get repainted between tenants. That work has different priorities: a clean, uniform finish, a fast turnaround and a paint that touches up without showing. If the building was built before 1978, the landlord is the party responsible for the lead rules, not the tenant.',
        'Condos in converted older buildings bring their own constraints. Shared hallways, scheduled elevator or stair access and rules about work hours all affect when a crew can arrive. It is worth reading the association documents before choosing a date.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Do I need a lead-safe painter for an interior repaint in an old Salem house?',
      a: 'If the house was built before 1978 and someone is being paid to disturb the paint by scraping or sanding, the EPA rule calls for a certified firm using lead-safe methods. Homeowners working on their own house are generally outside the rule, but renting out part of it changes that.',
    },
    {
      q: 'Why do the cracks in my plaster walls keep coming back after painting?',
      a: 'Most hairline plaster cracks follow the lath and move slightly with the seasons. Painting over them without opening and filling them with a flexible compound lets them reappear. Wider or sagging cracks mean the plaster itself has lost its grip and needs repair first.',
    },
    {
      q: 'Can old trim be saved, or does it need to be replaced?',
      a: 'Usually it can be saved. Years of paint round off the edges, but careful scraping, selective stripping and fresh primer bring most profiles back. Replacement is for rot or missing pieces, not for paint buildup.',
    },
    {
      q: 'What causes paint to peel on interior walls near the harbor side of the house?',
      a: 'Moisture. Salem has a lot of water around it, and rooms on the damp side, or with poor ventilation, hold humidity. Peeling usually means water is getting in from a leak or condensation, and it should be traced before repainting.',
    },
    {
      q: 'How do I prepare a room before painters arrive?',
      a: 'Clear small items and wall hangings, empty closets that are being painted and move furniture away from the walls. Decide ahead of time which rooms get trim work, and tell the crew about stuck windows and any fragile finishes.',
    },
    {
      q: 'Is it worth repainting a rental unit between tenants in an older building?',
      a: 'Fresh paint helps a unit show well and hides wear. In a building from before 1978 the lead rules apply to the work, so the landlord should ask for the lead-safe approach in the estimate.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Salem',
      href: '/salem/exterior-painting',
      note: 'The outside of the same older house, with salt air and clapboard in mind.',
    },
    {
      label: 'Cabinet refinishing in Salem',
      href: '/salem/cabinet-refinishing',
      note: 'Kitchens in older Salem houses often keep their original cabinet boxes.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A longer read on what pre-1978 paint means for a repaint.',
    },
    {
      label: 'Interior painting in Peabody',
      href: '/peabody/interior-painting',
      note: 'The neighboring city, with a younger mix of housing.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe the rooms and the age of the house in the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'salem/exterior-painting',
  title: 'Exterior Painting in Salem, MA: Harbor Air & Clapboard',
  description:
    'Exterior painting for Salem MA houses: salt spray, clapboard and trim repair, lead-safe scraping and the spring and fall windows that work.',
  h1: 'Exterior House Painting in Salem, Massachusetts',
  lede:
    'A city with more water than land is hard on paint. Here is what that does to clapboard, trim and porches, and how to plan around it.',
  intro: [
    'Salem’s own numbers tell the story. The Wikipedia entry lists roughly 8.3 square miles of land and about 10 square miles of water, with Salem Harbor on one side and the North and South rivers on the others. Houses here take wind, damp air and salt spray all year, and the ones near the water at the Willows, Winter Island and along Derby Street get it harder than houses inland on Highland Avenue or near Gallows Hill.',
    'Most exterior failures we would expect in a Salem house start the same way: water finds a gap in the paint film, gets behind it and lifts it. By the time peeling is visible on a south wall, the boards underneath may have been damp for years. This page walks through what exposure does, which parts of a Salem house are most likely to fail first, and how the paint season works on the North Shore.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'Choosing the Painting Window on Salem’s Coast',
      intro: 'Paint needs dry surfaces and moderate temperatures, and the harbor makes both less predictable than inland.',
      items: [
        {
          title: 'Late spring after the damp lifts',
          text: 'May and early June are good when boards have dried out after winter. Morning fog off the harbor can still delay starts, so ask about how a crew handles a wet morning.',
        },
        {
          title: 'Summer, with a caution about heat and spray',
          text: 'Long days help, but a south wall in direct sun can dry paint too fast. Salt and dust blow onto fresh coats near the water, so work on the exposed side is often timed for calm days.',
        },
        {
          title: 'Early fall as the second window',
          text: 'September and early October bring cooler, drier air that many painters prefer. Nights approaching the lower range for the product require checking the label before the final coat.',
        },
        {
          title: 'Winter and early spring',
          text: 'Not a time for exterior coating. It is the time to schedule, get repairs on the list and let any wet wood dry out.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'What Salt Air and Constant Damp Do to a Finish',
      paragraphs: [
        'Salt is hygroscopic: it pulls moisture out of the air and holds it on the surface. On painted siding near the harbor that means the film stays damp longer, mildew grows in shaded corners and metal fasteners and flashing corrode faster. Washing the house before painting is not cosmetic here; salt residue left under a new coat shortens its life.',
        'Freeze and thaw does the rest. Water that gets under the paint at a cracked joint freezes, expands and pops the film off. This is why corners, window sills, the bottom edge of clapboards and the tops of porch rails fail before the middle of a wall. A good job spends most of its time on those places.',
        'Wind-driven rain is the third factor. In an open spot like Salem Neck, a nor’easter pushes water sideways against walls that would never be wet in an inland town. North and east faces deserve the most careful prep.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Where Salem Houses Fail First',
      intro: 'Walk around the house with this list. Early repairs are small ones.',
      items: [
        {
          title: 'Lowest clapboard courses',
          text: 'Water splashes up from roofs, porches and the ground. The lowest course soaks it up, and the paint fails there first. Rot at this edge is common on older houses.',
        },
        {
          title: 'Window sills and casings',
          text: 'Flat surfaces collect water. Check for soft wood by pressing with a screwdriver; if it sinks in, the sill needs a repair or replacement before paint.',
        },
        {
          title: 'Porch rails, posts and the underside of steps',
          text: 'Horizontal surfaces and end grain take the worst wear. Porches on older Salem houses often have decades of paint on rail caps that never had a good seal.',
        },
        {
          title: 'Trim under the eaves and at the gables',
          text: 'Failing gutters send water down the fascia and rake boards. A new paint job will not last if the gutter above it still drips.',
        },
        {
          title: 'Shutters, doors and fine detail',
          text: 'Entry doors, shutters and decorative trim get lots of attention from visitors and need a harder-wearing finish than a plain wall.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping Old Exterior Paint: The Lead Rule Salem Owners Should Know',
      intro:
        'Houses here are old enough that the first coats on the siding almost certainly predate 1978. That puts exterior scraping and sanding under a federal rule.',
      permit: RRP_EXT,
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found in Salem and How Each Takes Paint',
      intro: 'The surface decides the prep, the primer and the expected life of the job.',
      columns: ['Siding', 'Typical prep', 'Main risk here', 'Notes'],
      rows: [
        [
          'Wood clapboard',
          'Scrape loose paint, spot-prime bare wood, replace rotted boards, caulk joints.',
          'Moisture behind the film and rot at the lower edge.',
          'Most common on pre-1900 houses and responds well to maintenance.',
        ],
        [
          'Wood shingles',
          'Wash, scrape, back-prime where practical.',
          'Salt and mildew in the grain; shingles curl when wet.',
          'Often stained rather than painted on newer houses.',
        ],
        [
          'Aluminum or vinyl over wood',
          'Wash, check for loose panels.',
          'Fading and chalk; moisture trapped behind panels.',
          'Aluminum can be painted; vinyl has limits on dark colors.',
        ],
        [
          'Brick and masonry',
          'Clean, repoint where needed, use a breathable coating if painted.',
          'Salt efflorescence and failing joints.',
          'Painting masonry is hard to reverse, so decide carefully.',
        ],
      ],
    },
    {
      kind: 'steps',
      heading: 'How an Exterior Job Runs on a Salem Lot',
      intro: 'Small lots and close neighbors change how the work is staged.',
      steps: [
        {
          title: 'Walk the house and mark every repair',
          desc: 'Soft wood, failed caulk, loose trim and flaking areas are noted before anyone gives a price, so the quote covers carpentry as well as paint.',
        },
        {
          title: 'Wash the whole house and let it dry',
          desc: 'Salt, mildew and chalk are washed off with low pressure so the water does not get behind the siding. Drying time varies with fog and shade.',
        },
        {
          title: 'Scrape and sand with containment on older houses',
          desc: 'In a pre-1978 house this is the lead-safe step: ground covers, controlled dust and careful cleanup, particularly close to neighbors on tight lots.',
        },
        {
          title: 'Repair and prime bare spots',
          desc: 'Rotted boards are replaced or filled, and all bare wood is primed the same day if the weather allows.',
        },
        {
          title: 'Caulk, then paint trim and body in the right order',
          desc: 'Gaps are sealed with an exterior caulk that stays flexible, and coats are applied top to bottom with enough time between them.',
        },
        {
          title: 'Walk the finished house with the owner',
          desc: 'Check shaded corners, window tops and rail caps for missed spots before staging is taken down.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions Worth Asking About an Exterior Estimate in Salem',
      items: [
        'Does the quote cover carpentry repairs, or is paint only?',
        'How will the house be washed, and how long will it dry before painting?',
        'If the house predates 1978, what lead-safe steps are in the scope?',
        'How will plants, cars and neighbors’ property be protected on a tight lot?',
        'Which sides are most exposed, and what extra prep do they get?',
        'What happens to the schedule if fog or a storm delays a day?',
        'Is the color change visible from the street? If your house is in an older neighborhood, ask the city whether any review applies before ordering paint.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How often should a house near Salem Harbor be repainted?',
      a: 'There is no fixed number. Houses on exposed ground at the Willows or Winter Island weather faster than ones inland, and a south wall ages faster than a shaded one. Inspect annually and touch up early rather than waiting for wide peeling.',
    },
    {
      q: 'Is it okay to paint in the fog or damp morning air?',
      a: 'Paint should go onto dry surfaces, and most labels give a minimum temperature and a limit on humidity or dew. If boards feel damp to the touch in the morning, a good crew waits until they dry.',
    },
    {
      q: 'Do I need a lead-safe contractor for exterior work on an old Salem house?',
      a: 'If the house was built before 1978 and a firm is paid to scrape or sand the paint, the EPA rule requires certification and lead-safe methods. Owners doing their own work are generally outside it, but renting out part of the house changes that.',
    },
    {
      q: 'Can I paint over peeling clapboard without scraping?',
      a: 'The new coat will only be as sound as what is under it. Loose paint pulls away and takes the new layer along. Scraping and spot-priming are the part of the job that decides its life.',
    },
    {
      q: 'Does my house need review before I change its color?',
      a: 'Salem has local historic districts, and whether a property is in one depends on its address. Contact the city’s planning department or historical commission before choosing a new color or changing exterior materials, so you know if review applies.',
    },
    {
      q: 'What can I do about mildew on the north side of my house?',
      a: 'Wash it with a mild cleaner and a soft brush, rinse gently, and let the wall dry. If mildew returns every season, look at shade, gutters and ventilation, and consider a paint with mildew resistance.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Salem',
      href: '/salem/interior-painting',
      note: 'The plaster, trim and lead-safe side of the same older house.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'A broader guide to choosing a coating for freeze, thaw and damp.',
    },
    {
      label: 'Salem painting overview',
      href: '/salem',
      note: 'All four painting services for Salem in one place.',
    },
    {
      label: 'Exterior painting in Peabody',
      href: '/peabody/exterior-painting',
      note: 'The next city inland, with a different exposure.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Tell us which side of the house takes the worst weather.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'salem/cabinet-refinishing',
  title: 'Cabinet Refinishing in Salem, MA: Old Kitchens',
  description:
    'Kitchen cabinet refinishing in Salem MA: worn wood boxes in 1800s and 1900s houses, when to refinish or replace, and lead-safe sanding.',
  h1: 'Kitchen Cabinet Refinishing in Salem, MA',
  lede:
    'Salem kitchens are small, odd-shaped and often decades older than the rest of the house. Refinishing the cabinets is frequently the sensible move.',
  intro: [
    'Many kitchens in Salem were fitted into houses that never had one in this form. A Victorian near the Common might have its kitchen in a rear wing added later; a worker’s house off Derby Street might have a narrow galley squeezed between a stair and an exterior wall. Cabinet layouts here are shaped by the house, not by a catalog, and that is the main reason a refinish is attractive: the boxes already fit.',
    'This page covers what a refinish includes, where it makes sense compared with replacing, what to expect in a house built before 1978 and how to decide on a finish. It also lists questions for a kitchen where doors have been repainted several times and hinges are starting to give up.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: Choosing for an Older Salem Kitchen',
      intro: 'The right answer depends on the condition of the boxes and what you want from the layout.',
      columns: ['Option', 'What changes', 'Fits best when', 'Limits'],
      rows: [
        [
          'Refinish in place',
          'Doors, drawer fronts and frames are cleaned, sanded, primed and sprayed or brushed with a hard finish.',
          'The boxes are solid wood or good plywood and the layout works.',
          'Does not change the layout or fix worn hardware holes by itself.',
        ],
        [
          'Refinish plus new hardware and hinges',
          'Same as above, with fresh pulls, soft-close hinges and drawer slides.',
          'Doors sag, drawers stick or the old pulls are loose.',
          'New hinge placement can leave old holes that have to be filled.',
        ],
        [
          'Reface',
          'New door and drawer fronts on existing boxes, with veneer on the frames.',
          'You want a different door style, such as a shaker profile.',
          'More cost than a paint refinish, and the frame veneer is permanent.',
        ],
        [
          'Replace',
          'New cabinets and usually new counters.',
          'Boxes are water-damaged, the layout is unworkable or you are gutting the room.',
          'Walls and floors in old houses are rarely square, which makes fitting slow.',
        ],
      ],
    },
    {
      kind: 'prose',
      heading: 'The Kitchens You Find in Salem’s Different Eras',
      paragraphs: [
        'The data we have on Salem puts the typical house between the 1800s and the 1920s, in Federal, Victorian, Colonial and maritime styles. Federal and Colonial houses had their kitchens remodeled many times, often with 1950s or 1960s wood cabinets that were then painted. Those boxes are usually solid and surprisingly well built, with face frames that sand cleanly.',
        'Victorian and early-1900s houses often have built-in pantry cabinets, glass-front uppers and tall narrow cupboards that would be impossible to reproduce on a normal budget. Refinishing keeps them. Replacing them with stock cabinets loses what makes the room feel like it belongs to the house.',
        'In converted multi-unit buildings, kitchens tend to be small and boxy, with the same builder-grade cabinets repeated unit to unit. Here a uniform, durable finish is the aim, and landlords care more about how it holds up between tenants than about the exact color.',
      ],
    },
    {
      kind: 'steps',
      heading: 'What Happens to a Door From Pickup to Hanging',
      intro: 'Each stage protects the next, which is why shortcuts show up as peeling at the edges.',
      steps: [
        {
          title: 'Number, remove and label every door and drawer',
          desc: 'Hinges go in labeled bags, doors are numbered and photographed so they return to the same opening.',
        },
        {
          title: 'Degrease before any sanding',
          desc: 'Kitchen cabinets carry years of cooking residue. Sanding over it drives grease into the wood and the new finish fails to bond.',
        },
        {
          title: 'Strip or sand to a sound surface',
          desc: 'Thick old paint is sanded back or stripped; in an older house this is the step where lead-safe practices apply.',
        },
        {
          title: 'Fill, prime and sand again',
          desc: 'Dents and old hardware holes are filled, and a bonding primer goes on, followed by a light sanding to a smooth base.',
        },
        {
          title: 'Apply the topcoats in thin layers',
          desc: 'Two or more thin coats cure harder and look better than one heavy coat. Doors are dried flat so the finish does not sag.',
        },
        {
          title: 'Rehang, adjust and check the reveals',
          desc: 'Doors are aligned, hinges are adjusted and drawer slides are tested before the job is called finished.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Sanding Old Cabinet Finishes in a Pre-1978 Salem House',
      intro:
        'Older kitchens can carry lead in layers of paint on doors and frames. The federal rule below applies when paid contractors sand it.',
      permit: RRP_CAB,
    },
    {
      kind: 'cards',
      heading: 'Common Problems in Salem Cabinets and the Fix for Each',
      items: [
        {
          title: 'Painted-over grease on door edges',
          text: 'The area around the stove and the edges people touch collects grease. Strong degreasing and a bonding primer are the only reliable remedies.',
        },
        {
          title: 'Sagging doors and loose hinge screws',
          text: 'Stripped screw holes in old wood are plugged with glued dowels, then re-drilled. A longer screw into a worn hole just spins.',
        },
        {
          title: 'Swollen doors beside the sink or dishwasher',
          text: 'Water damage that has changed the shape of a door is not fixable with paint. Replacing that door or drawer front is the honest answer.',
        },
        {
          title: 'Doors that stick because of paint buildup',
          text: 'Layers of paint on the edges make doors rub the frame. Sanding the edges back before refinishing restores the gap.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Check These Before You Choose Refinishing',
      items: [
        'Open every drawer and door, and note which ones stick, sag or wobble.',
        'Look inside the sink base for water stains, soft wood or a musty smell.',
        'Decide whether the layout works or the real problem is storage.',
        'Pick a finish for the wear it will take: a family kitchen needs a harder topcoat than a guest pantry.',
        'Ask whether the kitchen is in a house built before 1978 and how sanding dust will be handled.',
        'Plan for the kitchen to be out of use for several days, and for temporary storage for contents.',
        'Choose hardware before the work starts so holes are filled once.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Is it worth refinishing cabinets in an older Salem house?',
      a: 'If the boxes are solid wood or sturdy plywood and the layout works, usually yes. Old cabinets often outlast new stock units, and refinishing preserves built-in details that are hard to match.',
    },
    {
      q: 'How do I know if my cabinets are too far gone to refinish?',
      a: 'Water damage under the sink, swollen or delaminating panels and broken frames are signs. Cosmetic wear, such as dull paint, stains and dated color, is fixable by refinishing.',
    },
    {
      q: 'Will refinishing my cabinets involve lead concerns?',
      a: 'If the house was built before 1978 and someone is paid to sand the old finish, the EPA rule calls for a lead-safe certified firm. A good estimate says how dust is controlled and cleaned up.',
    },
    {
      q: 'Can dark stained cabinets in my Salem kitchen go white?',
      a: 'Yes. Dark stained wood needs a stain-blocking primer so tannins do not bleed through, and open grain on oak may need filling if you want a smooth look.',
    },
    {
      q: 'Which finish stands up to a busy Salem kitchen?',
      a: 'A cabinet-grade urethane or similar hard coating, applied in thin coats and fully cured, handles cleaning and handling better than ordinary wall paint. Ask how long the finish needs to cure before heavy use.',
    },
  ],
  links: [
    {
      label: 'Kitchen cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer comparison to help decide between refinishing and replacing.',
    },
    {
      label: 'Interior painting in Salem',
      href: '/salem/interior-painting',
      note: 'Walls, ceilings and trim to match the new cabinets.',
    },
    {
      label: 'Cabinet refinishing in Peabody',
      href: '/peabody/cabinet-refinishing',
      note: 'Nearby, with postwar kitchens.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe the kitchen and the age of the house in the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'salem/commercial-painting',
  title: 'Commercial Painting in Salem, MA: Shops & Offices',
  description:
    'Commercial painting for Salem MA shops, restaurants, offices and multi-unit buildings: after-hours scheduling, tourist-season timing and older buildings.',
  h1: 'Commercial Painting for Salem, Massachusetts Businesses',
  lede:
    'A downtown storefront, a harbor-side restaurant and a rental building each need a different plan. This page covers how to schedule and scope the work.',
  intro: [
    'Salem’s business life is shaped by its visitors. The House of the Seven Gables, the Peabody Essex Museum, the Salem Maritime National Historic Site and Salem Willows draw people through the city, and the shops, restaurants and lodging along Essex Street, Derby Street and the waterfront depend on how they look. Salem State University adds its own steady flow of rental housing, offices and food service around the city.',
    'For owners and managers that means a painting project has to fit around trade, not the other way around. A closed front door during the busiest weeks costs more than the paint does. This page is about planning commercial work in Salem: when to schedule, what the older buildings need, how to keep a space running and what to include in a request.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'Timing Commercial Work Around Salem’s Visitor Calendar',
      intro: 'The city’s busy times are well known to anyone who runs a business here, and they set the available windows.',
      items: [
        {
          title: 'The long fall rush',
          text: 'October is the heaviest month for downtown foot traffic. Exterior and storefront work belongs before it begins, with paint cured and scaffolding gone.',
        },
        {
          title: 'Late winter, the strongest interior window',
          text: 'January through March are quieter for many shops and restaurants. Interior repainting, dining rooms and back-of-house areas fit here.',
        },
        {
          title: 'Spring before the season builds',
          text: 'April and May suit exterior storefronts, signage trim and doors once temperatures allow.',
        },
        {
          title: 'Summer, with waterfront cautions',
          text: 'Harbor-side buildings near the Willows and Pickering Wharf deal with salt spray and breeze; time exterior coats for calm, dry days.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types You Find in Salem’s Commercial Districts',
      intro: 'Each needs different prep, products and access.',
      items: [
        {
          title: 'Brick and wood storefronts downtown',
          text: 'Older commercial buildings mix brick, wood trim and display windows. The wood trim around windows and doors is the first part to fail, and it needs repair before painting.',
        },
        {
          title: 'Dining rooms, cafes and bars',
          text: 'Kitchens need washable, moisture-tolerant coatings and a schedule that works around health codes and service hours. Dining rooms need a finish that hides wear.',
        },
        {
          title: 'Mixed-use buildings with apartments above',
          text: 'Shops on the ground floor and apartments above are common. The upper floors are residential, and where they predate 1978 the lead rules apply to work that disturbs paint.',
        },
        {
          title: 'Offices and professional suites',
          text: 'Clean lines, minimal disruption and a fast return to use matter most. Hallways, reception areas and conference rooms are typically the priority.',
        },
        {
          title: 'Hotels, inns and guest lodging',
          text: 'Rooms are painted in rotation so the rest stay available. Corridors, stairwells and common rooms take the most scuffs.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Keeping a Salem Business Open During a Repaint',
      intro: 'A practical sequence for occupied space.',
      steps: [
        {
          title: 'Agree on zones and hours',
          desc: 'Break the space into sections and decide which can be closed and when. Many jobs run in the evening or before opening.',
        },
        {
          title: 'Protect inventory, equipment and display',
          desc: 'Fixtures, merchandise, kitchen equipment and electronics are covered or moved before surface prep begins.',
        },
        {
          title: 'Choose low-odor products where people are present',
          desc: 'Low-VOC paint reduces smell in dining rooms, offices and shared hallways, and dries quickly enough to reopen the next morning.',
        },
        {
          title: 'Prep after hours, finish in controlled stages',
          desc: 'Sanding, patching and priming happen while the space is empty. Finish coats follow so wet surfaces are not in a customer path.',
        },
        {
          title: 'Mark wet areas and walk the zone before reopening',
          desc: 'Signs and barriers protect fresh paint, and a final walkthrough makes sure nothing blocks exits or entrances.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Daycares and Mixed-Use Buildings: When the Lead Rule Reaches a Commercial Job',
      intro:
        'Most commercial paint work is outside this rule, but two kinds of Salem building are not: childcare spaces and older buildings with apartments.',
      permit: RRP_COM,
    },
    {
      kind: 'compare',
      heading: 'Coating Choices by Commercial Space',
      columns: ['Space', 'Suggested type', 'Why', 'Consider'],
      rows: [
        [
          'Restaurant kitchen and prep area',
          'Washable, moisture-resistant semi-gloss',
          'Cleans easily and resists grease and steam.',
          'Check that it suits the health inspector’s expectations.',
        ],
        [
          'Retail floor walls',
          'Scuff-resistant matte or eggshell',
          'Hides wear and touches up cleanly.',
          'Colors that photograph well suit tourist traffic.',
        ],
        [
          'Offices and corridors',
          'Durable eggshell',
          'Handles daily contact.',
          'Plan for touch-up stock after the job.',
        ],
        [
          'Exterior doors and trim on the street',
          'Exterior-grade satin or gloss over primed wood or metal',
          'Handles weather, salt and handling.',
          'Salt exposure near the harbor shortens the life of cheap coatings.',
        ],
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Include When You Request a Commercial Estimate',
      items: [
        'The type of space, its approximate size and whether it is occupied during the work.',
        'The hours you can close, and any dates around events or peak weeks to avoid.',
        'Whether the building was built before 1978, and whether any part is residential.',
        'Surfaces involved: drywall, plaster, brick, wood trim, metal doors or ceilings.',
        'Any existing damage, such as water stains, peeling or failing caulk.',
        'Whether you are the owner or a tenant, and who must approve the colors.',
        'Whether a landlord, condo association or other party sets rules for exterior changes.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Salem restaurant be repainted without closing for days?',
      a: 'Often yes, by working in zones and after hours. Kitchens usually need a longer closure than dining rooms, and the order of work depends on which areas can be shut and for how long.',
    },
    {
      q: 'When is the best time to repaint a downtown storefront in Salem?',
      a: 'Before the October rush and in the quieter months of late winter for interiors. Exterior work needs suitable weather, so spring and early fall are usually the workable windows.',
    },
    {
      q: 'Does my commercial building need review before I change its exterior color?',
      a: 'It might. Salem has local historic districts, and a lease or condo documents can have their own rules. Check with the city and the building owner before ordering paint.',
    },
    {
      q: 'What if my building has apartments above the shop?',
      a: 'The residential floors are treated as housing under the lead rule if they were built before 1978. Tell the contractor, so the estimate includes lead-safe practices where they apply.',
    },
    {
      q: 'How do I keep paint smell away from customers?',
      a: 'Use low-odor, low-VOC products, ventilate the space and schedule finish coats when it is empty so that the odor fades before opening.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'General planning advice for owners and managers.',
    },
    {
      label: 'Exterior painting in Salem',
      href: '/salem/exterior-painting',
      note: 'The weather and salt side of a storefront repaint.',
    },
    {
      label: 'Commercial painting in Peabody',
      href: '/peabody/commercial-painting',
      note: 'The neighboring city’s business districts.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Tell us the space, the hours and the building age.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

export const salemPages: LocalPage[] = [interior, exterior, cabinets, commercial];

/* ────────────────────────────────────────────────────────────────────────── */

export const salemHub: LocalPage = {
  key: 'salem',
  title: 'Painting Contractor in Salem, MA | Mass Painters Pro',
  description:
    'Painting in Salem MA: interior, exterior, cabinet and commercial work for harbor-side houses, old plaster and downtown buildings. Request an estimate.',
  h1: 'Painting Services in Salem, Massachusetts',
  lede:
    'A coastal city with some of the oldest houses in the state: how painting here differs, and where to start.',
  intro: [
    'Salem was settled in 1626 and incorporated as a city in 1836, and it still looks like it. The McIntire area has colonial and Federal-era houses, Derby Street was built up in the mid to late 1800s for harbor workers, and the Willows neighborhood on Salem Neck is largely late nineteenth century. Most of the city’s houses are older than the paint on them, and many are older than the 1978 lead-paint ban.',
    'Mass Painters Pro provides four painting services in Salem: interior, exterior, cabinet refinishing and commercial. This page is an overview of what each involves in a city defined by its harbor, and it points to the longer pages for each. Estimates are requested through the form on this site.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'The Four Painting Services Available in Salem',
      intro: 'Each has its own page with more detail.',
      items: [
        {
          title: 'Old rooms, lath and casings',
          text: 'Plaster repair, layered trim and lead-safe prep in older houses. See the interior page for the full approach.',
        },
        {
          title: 'Siding, trim and porches',
          text: 'Clapboard, trim and porches exposed to harbor air. See the exterior page for the window and prep details.',
        },
        {
          title: 'Kitchen doors and frames',
          text: 'Keeping original boxes in odd-shaped old kitchens. See the cabinet page for refinish versus replace.',
        },
        {
          title: 'Storefronts and shared buildings',
          text: 'Shops, restaurants and mixed-use buildings in a visitor-driven economy. See the commercial page for scheduling.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why a Harbor City Changes How Paint Is Done',
      paragraphs: [
        'Salem has about 8.3 square miles of land and about 10 square miles of water, according to the Wikipedia infobox, and Salem Harbor, the North River and the South River surround much of it. That water shows up in the paint: salt on exposed siding, damp in north-facing rooms and mildew in shaded corners.',
        'The combination of old buildings and wet air means the preparation is the main part of the work. Scraping, repairs and priming decide how long a coat lasts, and the finish itself is the smallest part of the job.',
        'Exposure varies by neighborhood. A house on Salem Neck, near the Willows and Winter Island, sees more wind and spray than one on Highland Avenue. A good estimate takes that into account.',
      ],
    },
    {
      kind: 'permit',
      heading: 'One Rule That Applies Across Most of the City’s Older Housing',
      intro: 'If your house was built before 1978, this is the federal rule that affects how hired painters prepare surfaces.',
      permit: RRP_HUB,
    },
    {
      kind: 'seasons',
      heading: 'A Year of Painting Decisions in Salem',
      items: [
        {
          title: 'Winter is for planning',
          text: 'Request estimates, plan interior projects and note exterior repairs for spring.',
        },
        {
          title: 'Spring opens the exterior window',
          text: 'After boards dry out, exterior work can begin, with attention to fog and damp mornings.',
        },
        {
          title: 'Summer suits longer jobs',
          text: 'Long days help, with care for spray and heat on exposed walls.',
        },
        {
          title: 'Fall is the second exterior window',
          text: 'Cooler, drier days work well until nights get too cold for the product.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions Salem Owners Should Settle Before Hiring a Painter',
      items: [
        'Was the house built before 1978, and how will the contractor handle old paint?',
        'Are there repairs to wood trim or plaster that must be done before paint?',
        'Is the property exposed to harbor wind, spray or heavy shade?',
        'Does the address fall in a local historic district? Ask the city whether review applies before changing colors or materials.',
        'Is the work in an occupied space, a rental or a business that must stay open?',
        'Is a written estimate requested through the form so scope and surfaces are recorded?',
      ],
    },
    {
      kind: 'steps',
      heading: 'Starting a Salem Painting Project With Mass Painters Pro',
      steps: [
        {
          title: 'Describe the property in the form',
          desc: 'Say whether it is a house, condo or business, its approximate age and which rooms or sides are involved.',
        },
        {
          title: 'List the problems you can see',
          desc: 'Peeling, stains, cracks, soft wood or stuck windows. These shape the scope more than color does.',
        },
        {
          title: 'Pick the service page that fits',
          desc: 'Read the interior, exterior, cabinet or commercial page for the questions that apply to your job.',
        },
        {
          title: 'Review the written estimate',
          desc: 'Check that repairs, prep and the surfaces to be painted match what you described.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'What kind of painting work is most common in Salem?',
      a: 'Because so many houses are old, repair and preparation come first: plaster, wood trim and clapboard. Exterior repainting is shaped by harbor weather, and downtown businesses often schedule around visitor traffic.',
    },
    {
      q: 'Why does paint fail faster near the water in Salem?',
      a: 'Salt and humidity keep the surface damp, and wind-driven rain pushes water into joints. Freeze and thaw then lifts the film. Prep and sealing joints matter more than the choice of color.',
    },
    {
      q: 'Does Salem’s age mean I need to worry about lead?',
      a: 'If a house was built before 1978 there may be lead in old paint. The EPA rule requires certified, lead-safe practices when a firm is paid to disturb it, and owners of rentals have the same duty.',
    },
    {
      q: 'Which painting service should I start with on an old house?',
      a: 'Start with the problem that can get worse: failing exterior paint or water stains. Cosmetic projects such as cabinets and colors can follow.',
    },
    {
      q: 'How do I request an estimate for Salem?',
      a: 'Use the free estimate form on this site. Describe the property, its age and the surfaces involved, and include any known problems.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Salem',
      href: '/salem/interior-painting',
      note: 'Plaster walls, trim and lead-safe preparation.',
    },
    {
      label: 'Exterior painting in Salem',
      href: '/salem/exterior-painting',
      note: 'Harbor weather, clapboard and the best painting windows.',
    },
    {
      label: 'Cabinet refinishing in Salem',
      href: '/salem/cabinet-refinishing',
      note: 'Original kitchen cabinets and the refinish versus replace decision.',
    },
    {
      label: 'Commercial painting in Salem',
      href: '/salem/commercial-painting',
      note: 'Storefronts, restaurants and mixed-use buildings.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'The form is the way to start any Salem project.',
    },
  ],
};
