import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * HOPEDALE, MA.
 *
 * Sources opened for this file:
 *  - Hopedale (Wikipedia): incorporation 1886, Draper Corporation, factory closed 1980,
 *    Hopedale Pond, the Parklands (Olmsted-firm design, 1899), Charles River watershed, 2020 census
 *  - Hopedale Village Historic District (Wikipedia / National Register, 2002)
 *  - NPS Blackstone River Valley "Hopedale Company Housing": Dutcher Street duplexes 1902-1907
 *  - EPA Lead Renovation, Repair and Painting Program page (RRP rule, Massachusetts authorized program)
 */

const LEAD_RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/lead-renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Lead RRP Program',
  rules: [
    'The federal government banned lead-based paint in homes in 1978, and EPA notes that about three-quarters of U.S. homes built before 1978 still contain some.',
    'The RRP rule requires anyone paid to disturb painted surfaces in a pre-1978 home, childcare facility or preschool to be certified and to use lead-safe work practices.',
    'The rule generally does not apply to homeowners working on their own pre-1978 home, but it does apply to rentals, home childcare and homes bought to renovate and sell.',
    'EPA lists Massachusetts among the states authorized to run their own RRP program, so a Hopedale landlord or owner should ask the contractor which Massachusetts requirements apply.',
  ],
};

const LEAD_HUB: PermitFact = {
  authority: 'EPA, Lead Renovation, Repair and Painting Program',
  sourceUrl: 'https://www.epa.gov/lead/lead-renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Lead RRP Program',
  rules: [
    'EPA says lead dust from old paint is the hazard: chips and dust from worn surfaces such as doors and window sills can be inhaled or ingested.',
    'Paint that is intact and kept clean is generally not the problem. Scraping, sanding or demolition is what turns it into dust.',
    'Contractors paid to disturb paint in pre-1978 housing must be certified and trained in lead-safe work practices.',
    'Landlords, home childcare operators and people who renovate homes to resell them are covered even if they do the work themselves.',
  ],
};

export const hopedaleProfile: CityProfile = {
  slug: 'hopedale',
  county: 'Worcester County',
  zips: ['01747'],
  areas: ['Hopedale village center', 'Dutcher Street and Freedom Street (former Draper housing)', 'Mendon Street corridor', 'Hopedale Pond and the Parklands'],
  housing:
    'Hopedale grew as a company town around the Draper loom works. The town was incorporated in 1886, and the National Park Service describes rows of duplex company houses on Dutcher Street built between 1902 and 1907, larger than the typical mill house elsewhere. Around that core sit Victorian houses, colonials and mid-century ranches, so most homes are far older than 1978.',
  ground:
    'A small town of about 5.3 square miles in the Blackstone Valley, with most of its land draining to the Charles River watershed. Hopedale Pond sits close to the center and the Parklands surround it, which means damp, shaded siding and lots of tree cover on many streets.',
  landmarks: [
    'Hopedale Village Historic District (National Register, 2002)',
    'Hopedale Pond and the Parklands',
    'Hopedale Town Hall (dedicated 1887)',
    'Bancroft Memorial Library',
    'Little Red Shop Museum, 12 Hopedale Street',
    'Former Draper factory site',
  ],
  roads: ['Route 16 (Mendon Street)', 'Hopedale Street', 'Freedom Street', 'Dutcher Street'],
  permits: [LEAD_RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'hopedale/interior-painting',
  title: 'Interior Painting in Hopedale, MA: Old Draper Homes',
  description:
    'Interior painting for Hopedale homes: plaster walls, wide trim and lead-safe prep in pre-1978 houses, from Dutcher Street duplexes to ranches.',
  h1: 'Interior Painting for Hopedale, Massachusetts Homes',
  lede:
    'Plaster repair, woodwork and careful prep for a town where most houses were built long before lead paint was banned.',
  intro: [
    'Hopedale is a company town, and its houses still read that way from the inside. The Draper family built rows of duplexes along Dutcher Street between 1902 and 1907, and the National Park Service notes they were larger and roomier than the typical mill house. A century later those rooms have tall walls, deep window returns and woodwork that has taken more coats than anyone can count.',
    'That history shapes an interior paint job here. Before color, the questions are what is under the current paint, how sound the plaster is, and whether the house predates 1978. This page walks through the rooms, the trim and the prep a Hopedale homeowner should expect, and what to ask before anyone opens a can.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'What a Century of Paint Does to a Hopedale Room',
      paragraphs: [
        'In a house from the Draper era, the walls are often plaster over lath, and the plaster has usually been painted over wallpaper, oil-based enamel and flat latex in turn. Every layer tells you something. Hairline cracks that follow the lath lines are cosmetic. A soft, hollow-sounding patch near a ceiling stain means plaster has let go of the lath and needs to be reattached or replaced before it gets painted.',
        'Painters in this situation spend more time on surface than on color. Loose paint is scraped back to a sound edge, glossy old enamel is dulled so new paint can grip, and patches are feathered so they do not show when the afternoon light rakes across the wall. A wall that looks fine in a quote photo can hide a lot of this work.',
        'Mid-century ranches and later colonials in town are a different story. Drywall is easier, but ceilings are often textured, and a decades-old paint film on a bathroom ceiling may be chalking or peeling. We treat each house as its own case rather than assuming one method fits every address.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Where Old Hopedale Interiors Hide Surprises',
      intro: 'These are the spots that most often change the scope once a painter starts looking closely.',
      items: [
        {
          title: 'Sills, sash and painted-shut windows',
          text: 'Friction surfaces shed the most paint dust in an older home. Double-hung windows that were painted shut also need gentle freeing so they work again.',
        },
        {
          title: 'Stairwell walls and railings',
          text: 'Hands and shoulders wear through paint here first. Railings and balusters on older stairs carry many layers and need careful sanding between coats.',
        },
        {
          title: 'Plaster ceilings over the kitchen',
          text: 'Steam and grease build a film that makes new paint crawl or peel. Cleaning and a stain-blocking primer matter more than the topcoat.',
        },
        {
          title: 'Closets and attic knee walls',
          text: 'Rooms that were never repainted often carry the oldest finishes. They are worth including in the plan rather than discovering mid-project.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Work in a Town Built Before 1978',
      intro:
        'Because so much of Hopedale predates the 1978 ban, lead paint is a normal part of the conversation here, not an exception. This is what the federal rule says.',
      permit: LEAD_RRP,
    },
    {
      kind: 'steps',
      heading: 'How Prep Runs in a Pre-1978 Hopedale House',
      intro: 'The order matters, because the dusty steps have to be contained before the clean ones begin.',
      steps: [
        {
          title: 'Walk the rooms and test doubtful spots',
          desc: 'Peeling trim, window sills and doors are checked first. If the house predates 1978 and the work will disturb painted surfaces, lead-safe practices are planned in from the start.',
        },
        {
          title: 'Protect floors and seal the work area',
          desc: 'Plastic and drop cloths go down, vents are covered and doorways are sealed so dust does not travel to the rest of the house.',
        },
        {
          title: 'Wet scrape and hand sand instead of dry sanding',
          desc: 'Wet methods keep fine dust down. Power sanding of old paint without containment is what you do not want to see in a house like yours.',
        },
        {
          title: 'Repair plaster and caulk joints',
          desc: 'Cracks are filled, loose patches are secured and gaps at trim are caulked so the finished walls look continuous.',
        },
        {
          title: 'Prime, then apply finish coats',
          desc: 'Bare patches and stains get primer first, so the topcoat dries evenly instead of showing every repair.',
        },
        {
          title: 'Clean up and walk the result',
          desc: 'Surfaces are wiped down, debris is bagged and you inspect the rooms in daylight before the job is closed.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Put to an Interior Painter in Hopedale',
      intro: 'Plain answers to these tell you how the job will actually go.',
      items: [
        'Was my house built before 1978, and how will lead-safe practices apply to the work in my rooms?',
        'How will you handle cracked plaster, and who decides when a patch is not enough?',
        'Will doors and window sashes be removed, or painted in place?',
        'Which sheen goes on trim, walls and ceilings, and why?',
        'How will furniture, floors and stairs be protected?',
        'What happens if you find soft plaster or water stains once the old paint comes off?',
        'Can the work be done room by room if we are living in the house?',
      ],
    },
    {
      kind: 'compare',
      heading: 'Finish Choices for Hopedale Walls, Trim and Ceilings',
      intro: 'Sheen is a practical decision as much as a style one, especially in rooms with lots of wear.',
      columns: ['Surface', 'Common choice', 'Why it works', 'Watch out for'],
      rows: [
        [
          'Plaster walls in living rooms',
          'Flat or matte',
          'Soft finish hides ripples and patches in old plaster.',
          'Scuffs show more easily near doorways.',
        ],
        [
          'Wide window and door casings',
          'Satin or semi-gloss',
          'Wipes clean and defines the woodwork.',
          'High gloss exaggerates uneven old surfaces.',
        ],
        [
          'Kitchen and bath ceilings',
          'Moisture-resistant flat',
          'Stands up to steam without a shiny glare.',
          'Needs stain blocking first if water has ever reached it.',
        ],
        [
          'Stair railings and balusters',
          'Semi-gloss',
          'Tough finish for constant hand contact.',
          'Takes longer to cure, so plan for limited use at first.',
        ],
      ],
    },
    {
      kind: 'seasons',
      heading: 'Scheduling Interior Work Around a Hopedale Year',
      items: [
        {
          title: 'February and March indoors',
          text: 'A quiet time to repaint bedrooms and hallways while exterior projects wait. Heating keeps rooms in a good range for drying.',
        },
        {
          title: 'April pollen and damp',
          text: 'Open windows help ventilation, though pollen and damp days can slow curing near the pond side of town.',
        },
        {
          title: 'Pond-damp midsummer weeks',
          text: 'Humid weeks lengthen drying times. Running a dehumidifier and a fan keeps schedules realistic.',
        },
        {
          title: 'Hopedale autumn, before the holidays',
          text: 'Good for finishing before the holidays. Start early if you want hosting rooms done in time.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Is my Hopedale house likely to have lead paint?',
      a: 'If it was built before 1978, it can. Hopedale has a lot of housing from the Draper era and the decades after, so many homes qualify. A lead test of the specific surfaces is the only way to know, and it should happen before sanding or scraping.',
    },
    {
      q: 'Can plaster walls from a Dutcher Street duplex-style house be painted without replastering?',
      a: 'Often yes. Hairline cracks and small patches can be repaired and painted over. Large loose areas or crumbling plaster are better secured or replaced first, and a painter should tell you which case you have after tapping the walls.',
    },
    {
      q: 'Should I paint the trim in an older Hopedale home or strip it?',
      a: 'Most trim does not need stripping. Scraping loose paint, sanding the edges smooth and priming usually gives a clean result. Full stripping comes up when many layers have blurred the profile of the molding.',
    },
    {
      q: 'Do I have to move out while rooms are painted?',
      a: 'Not usually. Work can be sequenced room by room, with containment where old paint is disturbed. People with infants, pregnancy or breathing concerns may want to stay elsewhere for a day or two, and that is worth raising upfront.',
    },
    {
      q: 'Why does fresh paint peel in my bathroom after a few months?',
      a: 'Moisture and a dirty or glossy surface underneath are the usual causes. Cleaning, dulling the old film, priming and good ventilation make the difference. Without a working fan, any paint will struggle.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Hopedale',
      href: '/hopedale/exterior-painting',
      note: 'Siding, trim and the weather Hopedale houses face outside.',
    },
    {
      label: 'Cabinet refinishing in Hopedale',
      href: '/hopedale/cabinet-refinishing',
      note: 'Often scheduled alongside kitchen wall repainting.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'Background on what to check before disturbing old paint.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your rooms and house age on the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const exterior: LocalPage = {
  key: 'hopedale/exterior-painting',
  title: 'Exterior House Painting in Hopedale, MA',
  description:
    'Exterior painting in Hopedale MA: wood clapboard, shaded pond-side lots and freeze-thaw wear, with prep and season timing explained for local homes.',
  h1: 'Exterior House Painting in Hopedale, Massachusetts',
  lede:
    'Siding, trim and porches painted with Hopedale’s damp, shaded, freeze-thaw conditions in mind.',
  intro: [
    'Hopedale is small, about 5.3 square miles, and water is part of it. Hopedale Pond sits near the center, the Parklands wrap around it, and most of the town drains toward the Charles River. Mature trees and damp air slow drying on north-facing walls, which is why one side of a house can fail years before the others.',
    'Exterior paint here has to deal with that, plus Massachusetts winters. Wood expands and contracts through freeze-thaw cycles, and any gap that lets water in will lift paint from the inside. The sections below cover what to look for on your house, what prep matters, and how timing works through the year.',
  ],
  sections: [
    {
      kind: 'seasons',
      heading: 'A Painting Calendar for Hopedale Exteriors',
      intro: 'Paint needs dry surfaces and moderate temperatures. Here is how the local year tends to line up.',
      items: [
        {
          title: 'After the April thaw',
          text: 'Good for inspection once the thaw ends. Wood that stays damp after rain should be given time to dry before coatings go on.',
        },
        {
          title: 'Early summer in Hopedale, the steady window',
          text: 'Often the most dependable window. Longer days and lower humidity support prep and drying.',
        },
        {
          title: 'Pond dew on late-summer mornings',
          text: 'Warm and workable, though humid mornings near the pond can leave dew on surfaces. Painters wait for it to burn off.',
        },
        {
          title: 'September before the leaves',
          text: 'Cooler nights are fine as long as temperatures stay within what the paint label allows. Start before leaf season.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Why One Wall of a Hopedale House Fails First',
      paragraphs: [
        'The north and east walls of a house near the Parklands or along a tree-lined street stay damp longest. Algae and mildew grow on them, and paint on the lower courses of clapboard holds moisture against the wood. When we see peeling on one side and sound paint on the other, shade and water exposure are almost always the difference.',
        'The Draper-era housing around Dutcher Street and Freedom Street was built as rows of duplexes, which means shared walls, repeated rooflines and many identical details. Those details trap water at the same places on every house: window heads, porch columns and the joint where a porch roof meets the wall.',
        'Houses along Mendon Street, which carries Route 16, also get road spray and dirt on lower walls. A pressure rinse and a mildew treatment before painting is not a luxury on those lots.',
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding and Trim Types Common to Hopedale Streets',
      columns: ['Material', 'What it needs before paint', 'Typical trouble', 'Notes'],
      rows: [
        [
          'Wood clapboard',
          'Scraping, sanding, spot priming and caulking at joints',
          'Peeling at lower courses and butt joints',
          'Back-priming replaced boards helps them last.',
        ],
        [
          'Wood shingles',
          'Cleaning, spot priming and sometimes stain instead of paint',
          'Cupping and mildew',
          'Needs more material per square foot than flat siding.',
        ],
        [
          'Vinyl or aluminum siding',
          'Washing and an appropriate coating',
          'Chalking and fading',
          'Color choice is limited to what the surface can absorb heat-wise.',
        ],
        [
          'Wood trim and porch parts',
          'Scraping, repair of rot, priming and two finish coats',
          'Rot at end grain and steps',
          'Replace rotten sections first; paint will not stop decay.',
        ],
      ],
    },
    {
      kind: 'cards',
      heading: 'Weather Damage We Look For Around Hopedale',
      items: [
        {
          title: 'Blistering on sun-facing walls',
          text: 'Trapped moisture heats up and pushes paint off the wood. Venting and thorough drying before coating are the cure.',
        },
        {
          title: 'Gutter overflow stains',
          text: 'Leaves from mature trees clog gutters and send water down the siding. A clean gutter protects fresh paint.',
        },
        {
          title: 'Cracked caulk at windows',
          text: 'Freeze-thaw opens joints. Old caulk should be cut out and replaced, not painted over.',
        },
        {
          title: 'Porch floor peeling',
          text: 'Horizontal surfaces take weather and foot traffic, so they need a coating built for floors.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'From First Wash to Final Coat on a Hopedale House',
      steps: [
        {
          title: 'Inspect and mark repairs',
          desc: 'Soft wood, loose boards and failing caulk are flagged before any paint is considered.',
        },
        {
          title: 'Wash the exterior',
          desc: 'Dirt, mildew and chalk are removed so primer can bond. Surfaces must then dry fully.',
        },
        {
          title: 'Scrape and sand with lead-safe habits when needed',
          desc: 'On houses built before 1978, loose paint is handled with containment and cleanup to keep debris out of the soil and gutters.',
        },
        {
          title: 'Repair, caulk and spot prime',
          desc: 'Rot is cut out, joints are sealed and bare wood is primed.',
        },
        {
          title: 'Apply finish coats in good weather',
          desc: 'Coats go on within the temperature and humidity range the label allows, working with the sun to avoid dew.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Before You Pick an Exterior Painter in Hopedale',
      items: [
        'Is my house older than 1978, and how will paint debris be contained and cleaned up?',
        'What repairs are included, and who decides when a board is replaced?',
        'How many coats of primer and paint, and on which surfaces?',
        'How are the lower courses and damp north walls treated?',
        'What is the plan if rain interrupts the work?',
        'How are shrubs, porch furniture and the driveway protected?',
        'If the house sits in the historic district area, who checks whether color or material changes need review?',
      ],
    },
  ],
  faqs: [
    {
      q: 'When is the best time to paint a house exterior in Hopedale?',
      a: 'Late spring through early fall, with the best stretches usually in early summer and early fall. Surfaces need to be dry and temperatures within the paint label range, so a flexible schedule helps.',
    },
    {
      q: 'Why is paint peeling only on the shady side of my house?',
      a: 'Shade keeps wood damp, and moisture pushes against the paint from behind. Repairing water entry points, cleaning off mildew and allowing full drying before painting usually fixes it.',
    },
    {
      q: 'Does my home near Dutcher Street need special treatment because of its age?',
      a: 'Houses from that era are likely to have lead in old layers. Containing debris, using wet scraping and cleaning up thoroughly are standard on older homes. Ask how the painter will handle it.',
    },
    {
      q: 'Can the vinyl siding on my Hopedale house be repainted?',
      a: 'It can, using paint made for vinyl and in a color that is not much darker than the original, since dark colors absorb heat and can warp panels. Washing first is essential.',
    },
    {
      q: 'Will a power wash damage the old clapboard on my Hopedale home?',
      a: 'It can be, if done at low pressure from a proper distance. Too much force drives water behind the boards and raises the grain. A gentle wash with a cleaner often works better.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Hopedale',
      href: '/hopedale/interior-painting',
      note: 'Plaster, trim and lead-safe prep inside older homes.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'Material background for choosing a coating.',
    },
    {
      label: 'Exterior painting in Westborough',
      href: '/westborough/exterior-painting',
      note: 'A nearby town with a different housing mix.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Share photos and the age of your house with the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'hopedale/cabinet-refinishing',
  title: 'Cabinet Refinishing in Hopedale, MA | Kitchen Update',
  description:
    'Kitchen cabinet refinishing in Hopedale MA: old Draper-era kitchens, ranch layouts, what refinishing can fix and when replacing the boxes makes sense.',
  h1: 'Kitchen Cabinet Refinishing in Hopedale, Massachusetts',
  lede:
    'Refinishing doors and frames in Hopedale kitchens, from early 1900s duplexes to mid-century ranches.',
  intro: [
    'Kitchens in Hopedale span a wide range. Some sit in houses that began as Draper company housing in the early 1900s and have been remodeled several times. Others are in mid-century ranches and later colonials with builder cabinets that have never been touched. The wood is often solid and the boxes are square, even when the finish looks worn.',
    'Refinishing keeps those boxes and changes the surface. That can mean a new color, a cleaner sheen and new hardware, without tearing out counters. Below is how to judge whether your cabinets are worth refinishing, what the process involves and what to ask before agreeing to it.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'What Happens to a Hopedale Kitchen During Refinishing',
      intro: 'A realistic sequence, from emptying shelves to the last hinge.',
      steps: [
        {
          title: 'Number, label and remove the doors',
          desc: 'Doors and drawer fronts get matching numbers so they return to the opening they came from.',
        },
        {
          title: 'Degrease every surface',
          desc: 'Kitchen cabinets carry years of cooking residue. Paint will not hold to it, so heavy cleaning comes first.',
        },
        {
          title: 'Sand, fill and repair',
          desc: 'Dings, old hardware holes and worn edges are filled. Sanding gives the primer something to bite into.',
        },
        {
          title: 'Prime with a bonding coat',
          desc: 'A bonding primer is needed on glossy or varnished wood so the finish does not peel at the edges.',
        },
        {
          title: 'Apply finish coats, then cure',
          desc: 'Thin, even coats are sanded lightly between layers. Doors are laid flat to dry and kept away from use until cured.',
        },
        {
          title: 'Reinstall and adjust',
          desc: 'Hinges are aligned, doors are hung and gaps are checked before hardware goes back on.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: A Hopedale Decision Table',
      intro: 'The right call depends on the condition of the boxes and what you want from the room.',
      columns: ['Option', 'Good when', 'Not great when', 'Disruption'],
      rows: [
        [
          'Refinish (paint or stain)',
          'Boxes are solid and the layout works.',
          'Doors are warped or water-damaged.',
          'Moderate; the kitchen stays usable most days.',
        ],
        [
          'Reface (new doors on old boxes)',
          'You want a different door style.',
          'Boxes are swollen or sagging.',
          'Moderate to high.',
        ],
        [
          'Replace cabinets',
          'The layout is cramped or boxes are damaged.',
          'Existing boxes are sound and the budget is tight.',
          'High; counters and flooring are often affected.',
        ],
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading the Cabinets in an Older Hopedale Kitchen',
      paragraphs: [
        'Houses built in the company-housing era were not designed around modern kitchens. Rooms are smaller, ceilings are high and cabinets were added or rebuilt over the decades. You may find a run of 1950s steel or plywood cabinets next to newer boxes from a later renovation, all painted to match at some point.',
        'The first job is to separate sound from failing. Press along the face frames and the bottoms of sink-base cabinets. Soft or swollen wood near the sink means water has been getting in, and paint will not fix it. Solid frames with a dull or yellowed finish are good candidates.',
        'Kitchens in mid-century ranches often have simple flat-panel doors, which refinish cleanly. Raised-panel and beadboard styles take more time because the profile has to be sanded and coated in every groove.',
      ],
    },
    {
      kind: 'cards',
      heading: 'Problems That Show Up Around Hopedale Sink Bases and Stoves',
      items: [
        {
          title: 'Swollen sink-base floors',
          text: 'Slow leaks lift the bottom panel. Replace or patch the panel before any finish work.',
        },
        {
          title: 'Sticky residue beside the cooktop',
          text: 'Cabinets beside and above the cooktop hold sticky residue that blocks adhesion. It must be removed completely.',
        },
        {
          title: 'Worn edges at door pulls',
          text: 'Hand oils and years of use wear finish through to bare wood. Those spots need priming, not just a coat of paint.',
        },
        {
          title: 'Stained or yellowed clear coat',
          text: 'Old varnish can bleed tannins through light paint. Stain-blocking primer keeps white finishes clean.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions Before Hopedale Cabinets Leave the House',
      items: [
        'Will doors be refinished on-site or taken to a shop, and where will they be stored?',
        'What primer is used on varnished or glossy wood?',
        'Are drawer boxes and the inside of cabinets included, or just the visible faces?',
        'How long do the doors have to cure before normal use?',
        'Is the house older than 1978, and could old paint layers disturbed by sanding contain lead?',
        'Who handles hinges and hardware, and are new holes filled?',
        'How will dust be kept out of the rest of the house?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Choosing a Month for a Hopedale Kitchen Refinish',
      items: [
        {
          title: 'January and February kitchens',
          text: 'Indoor work is unaffected by weather, and shops are often less busy. Keep the room warm enough for finishes to cure.',
        },
        {
          title: 'Wet spring weeks',
          text: 'Damp days slow drying. Dehumidifying the work area helps coatings level and cure.',
        },
        {
          title: 'Muggy pond-side summers',
          text: 'High humidity near the pond area can lengthen cure times. Good air movement matters.',
        },
        {
          title: 'October ahead of Thanksgiving',
          text: 'A favorite window for finishing before holiday cooking begins.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can old cabinets in a Hopedale Draper-era house be refinished?',
      a: 'Usually yes, if the boxes are solid. Many older cabinets are well built, and a proper cleaning, primer and finish can make them look new. Water-damaged or sagging units may be better replaced.',
    },
    {
      q: 'Will refinished cabinets chip easily?',
      a: 'Quality finishes, applied over a bonding primer and given time to cure, hold up well. Edges and door pulls see the most wear, so they get extra attention in the prep.',
    },
    {
      q: 'Is it worth refinishing cabinets in a small ranch kitchen?',
      a: 'Often, since flat-panel doors refinish well. If the layout is the real problem, such as too few drawers, replacement or a layout change may serve you better than a new color.',
    },
    {
      q: 'Can I change from stained wood to white?',
      a: 'Yes. It needs good cleaning, a stain-blocking primer and often a grain filler for open-grain woods like oak. Expect more prep than a simple recolor of painted cabinets.',
    },
    {
      q: 'How long is the kitchen out of use?',
      a: 'Doors are off for several days in most cases, and finishes need additional time to cure. You can usually use the room with limits, and a painter should explain the timing for your layout.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Hopedale',
      href: '/hopedale/interior-painting',
      note: 'Walls and ceilings are often repainted with the cabinets.',
    },
    {
      label: 'Cabinet painting versus replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'More detail on weighing the two routes.',
    },
    {
      label: 'Cabinet refinishing in Grafton',
      href: '/grafton/cabinet-refinishing',
      note: 'A neighboring town with similar kitchens.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send your kitchen layout and photos with the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'hopedale/commercial-painting',
  title: 'Commercial Painting in Hopedale, MA | Business Spaces',
  description:
    'Commercial painting for Hopedale businesses: shops near Hopedale Street, offices, and Route 16 buildings, with occupied-space scheduling explained.',
  h1: 'Commercial Painting for Hopedale, Massachusetts Businesses',
  lede:
    'Storefronts, offices and mixed-use buildings painted around business hours in a small, walkable town center.',
  intro: [
    'Hopedale’s commercial life is compact. The town center grew around the Draper works, and the factory that dominated it closed in 1980 and was demolished beginning in 2020. What remains is a village of modest buildings along Hopedale Street, a handful of properties on Route 16, and civic landmarks like Town Hall and the Bancroft Memorial Library close by.',
    'A commercial paint job here is usually small to mid-sized: a storefront, a professional office, a medical suite or a multi-tenant building. The challenge is rarely scale. It is timing, access and keeping a business open. This page covers how that works in practice.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Painting Around Business Hours in a Small Town Center',
      paragraphs: [
        'In a place the size of Hopedale, customers notice a closed door or a wet-paint sign. The practical answer is to sequence the work: one area at a time, with doors left clear, or evening and weekend hours for public-facing rooms.',
        'Older commercial buildings near the village center were often adapted from other uses. They can have mixed surfaces: brick, wood storefronts, plaster interiors and later drywall additions. Each takes a different prep, and a walkthrough before quoting should identify them.',
        'Because most buildings here are low-rise, exterior work rarely requires heavy equipment. Ladders, short scaffolds and lifts for taller facades are usually enough.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Settle Before Painting an Occupied Hopedale Space',
      items: [
        'Which hours can the painters access the space, and which areas must stay open to customers?',
        'Who moves inventory, shelving and equipment, and where does it go?',
        'What is the plan for low-odor coatings in areas where people work or wait?',
        'How are walkways, entrances and neighboring tenants kept clear?',
        'Is the building older than 1978, and how will lead-safe practices apply to disturbed paint?',
        'Who approves color changes if you rent the space?',
        'How is cleanup handled at the end of each work period?',
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types You Find Around Hopedale',
      items: [
        {
          title: 'Hopedale Street storefronts',
          text: 'Wood trim and signage areas need careful exterior prep and clean lines where trim meets glass.',
        },
        {
          title: 'One-suite professional offices',
          text: 'Drywall interiors repaint quickly, and the work is often scheduled for off-hours.',
        },
        {
          title: 'Route 16 properties',
          text: 'Roadside buildings take spray and dirt on lower walls and need washing before coating.',
        },
        {
          title: 'Civic and community spaces',
          text: 'Public halls and meeting rooms have high ceilings and large wall areas, so access equipment matters.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Commercial Coatings by Surface and Traffic',
      columns: ['Area', 'Coating type', 'Reason', 'Consideration'],
      rows: [
        [
          'Customer-facing walls',
          'Scuff-resistant eggshell or satin',
          'Cleans easily and holds color.',
          'Needs good lighting to avoid flashing.',
        ],
        [
          'Office ceilings',
          'Flat white',
          'Reduces glare and hides imperfections.',
          'Ceiling tiles may be better replaced than painted.',
        ],
        [
          'Exterior wood storefront trim',
          'Exterior-grade paint over primer',
          'Resists weather and sun.',
          'Joints at glass need good sealant.',
        ],
        [
          'Doors and frames',
          'Semi-gloss or enamel',
          'Handles heavy touching and cleaning.',
          'Metal doors need rust treatment first.',
        ],
      ],
    },
    {
      kind: 'steps',
      heading: 'How a Hopedale Commercial Job Is Staged',
      steps: [
        {
          title: 'Walk the space with the owner or manager',
          desc: 'Surfaces, access points, business hours and tenant concerns are mapped before pricing.',
        },
        {
          title: 'Agree on zones and work windows',
          desc: 'The space is divided so that painting moves through it without closing everything at once.',
        },
        {
          title: 'Protect and prep',
          desc: 'Floors, furniture and fixtures are covered. Surfaces are cleaned, patched and primed where needed.',
        },
        {
          title: 'Paint zone by zone',
          desc: 'Each zone is finished and cleared before the next begins, so the business regains usable space quickly.',
        },
        {
          title: 'Final walkthrough and touch-ups',
          desc: 'The owner inspects in normal lighting and punch-list items are corrected.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Commercial Work Through the Hopedale Year',
      items: [
        {
          title: 'Quiet January for Hopedale shops',
          text: 'Many shops are slower, which makes interior repainting easier to schedule.',
        },
        {
          title: 'Facades once the thaw ends',
          text: 'Facade work begins once temperatures and dryness allow.',
        },
        {
          title: 'Town events and foot traffic',
          text: 'Plan around town events that bring foot traffic to the village center.',
        },
        {
          title: 'Refreshing before holiday trade',
          text: 'A common deadline for retailers who want fresh spaces in time for peak season.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Hopedale shop stay open during painting?',
      a: 'Often, with planning. Work can be zoned, done after hours or scheduled for slow periods. Low-odor coatings and clear signage keep customers comfortable and safe.',
    },
    {
      q: 'How do I paint a rented storefront in Hopedale?',
      a: 'Check your lease for color or alteration limits and get the landlord’s approval in writing. A painter can provide samples or color notes you can share.',
    },
    {
      q: 'What about older commercial buildings and lead paint?',
      a: 'If a building predates 1978 and the work disturbs painted surfaces, lead-safe practices apply. Ask the contractor how they will test and contain dust, especially in spaces where the public comes and goes.',
    },
    {
      q: 'Does a small office need a different coating than a restaurant?',
      a: 'Often yes. Offices can use standard scuff-resistant paint, while kitchens, restrooms and dining areas need washable finishes that tolerate moisture and cleaning.',
    },
    {
      q: 'How much notice does a commercial painting project need?',
      a: 'Small jobs can be arranged with a few weeks of lead time, while larger or multi-tenant projects need more planning for access and approvals. Ask the painter for a realistic schedule after a walkthrough.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Hopedale',
      href: '/hopedale/exterior-painting',
      note: 'Facade and trim work for street-facing buildings.',
    },
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'General planning advice for owners and managers.',
    },
    {
      label: 'Commercial painting in Shrewsbury',
      href: '/shrewsbury/commercial-painting',
      note: 'Larger commercial corridors a short drive away.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Tell us about your building and hours on the online form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'hopedale',
  title: 'Painting Contractor in Hopedale, MA | Mass Painters Pro',
  description:
    'Painting in Hopedale MA: interior, exterior, cabinet and commercial work for a former Draper company town, with local housing and weather notes.',
  h1: 'Painting in Hopedale, Massachusetts',
  lede:
    'A guide to painting in a company town: what the houses are, what the weather does to them and how to plan the work.',
  intro: [
    'Hopedale began as a Christian utopian community in the 1840s and became a Draper company town, incorporated in 1886. The Draper Corporation made looms here until its factory closed in 1980. Today it is a quiet town of about six thousand people, in the Blackstone Valley, with a National Register historic district and a lot of old housing.',
    'That mix of history and housing shapes every painting decision. Many homes predate 1978, so lead-safe handling matters. Trees and the pond keep siding damp. Small kitchens and village storefronts have their own needs. Mass Painters Pro takes on interior painting, exterior painting, cabinet refinishing and commercial painting in Massachusetts, and this page points you to the right starting place.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Painting Jobs, Four Hopedale Starting Points',
      intro: 'Each service has its own page with local detail.',
      items: [
        {
          title: 'Rooms with old plaster',
          text: 'Interior work in Draper-era houses involves plaster repair, wide trim and lead-safe prep. See the interior painting page.',
        },
        {
          title: 'Clapboard and shaded walls',
          text: 'Exterior painting here has to handle pond-side dampness and freeze-thaw. See the exterior painting page.',
        },
        {
          title: 'Solid kitchen boxes',
          text: 'Cabinet refinishing suits kitchens with sound frames and tired finishes. See the cabinet refinishing page.',
        },
        {
          title: 'Village storefronts and offices',
          text: 'Commercial painting is planned around open hours. See the commercial painting page.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'A Company Town and Its Paint Problems',
      paragraphs: [
        'The National Park Service describes duplex company houses on Dutcher Street built between 1902 and 1907, roomier than typical mill housing, and says that by 1910 all Hopedale houses had water, gas, electricity and indoor plumbing. The Drapers maintained those houses themselves, so the paint history of many of them was once handled by one owner.',
        'That uniformity is gone. Individual owners have repainted in different colors, materials and methods, and the old company-era rows now vary house to house. What they still share is age: layers of paint, wood that has seen a century of weather and details like porches and wide trim.',
        'The Hopedale Village Historic District, listed on the National Register in 2002, covers the old mill area and extends along Dutcher and Freedom Streets and a stretch of Mendon Street. National Register listing is different from local rules. If you are curious whether a color or material change at your address needs any review, check with the town.',
      ],
    },
    {
      kind: 'steps',
      heading: 'Planning a Painting Project in Hopedale',
      steps: [
        {
          title: 'Decide what is wearing out',
          desc: 'Peeling siding, cracked plaster or tired cabinets point to different jobs. Walk the property and photograph problem spots.',
        },
        {
          title: 'Find the age of the building',
          desc: 'Houses built before 1978 may contain lead paint, which affects prep and cleanup.',
        },
        {
          title: 'Pick a season',
          desc: 'Exterior work belongs in the dry, moderate months. Interior work is flexible.',
        },
        {
          title: 'Request an estimate',
          desc: 'The online form is the way to ask. Include photos and a description of what you want.',
        },
        {
          title: 'Review scope in writing',
          desc: 'Confirm prep, coats, repairs and cleanup before anything starts.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'The Lead Rule That Applies to Many Hopedale Homes',
      intro: 'It is worth understanding before any scraping or sanding begins.',
      permit: LEAD_HUB,
    },
    {
      kind: 'checklist',
      heading: 'Before You Hire a Painter in Hopedale',
      items: [
        'Ask how lead-safe practices apply if your house was built before 1978.',
        'Request a written scope listing prep, repairs and coats.',
        'Ask how weather delays are handled for exterior work.',
        'Confirm how furniture, floors and landscaping will be protected.',
        'Ask what is done about water damage or rot found along the way.',
        'Check whether color or material changes at your address might involve any town review.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Painting Through the Hopedale Calendar',
      items: [
        {
          title: 'Hopedale in deep winter',
          text: 'Interior projects and cabinets are the focus while exteriors wait.',
        },
        {
          title: 'Hopedale at thaw time',
          text: 'Time for inspecting what winter did to siding and trim.',
        },
        {
          title: 'Hopedale in peak season',
          text: 'Peak exterior season, with humid days to watch near the pond.',
        },
        {
          title: 'Hopedale in the leaf months',
          text: 'A last window for exterior work and a good time for interiors before the holidays.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'What kinds of homes are common in Hopedale?',
      a: 'A mix of Draper-era duplexes and single houses from the early 1900s, Victorians, colonials and mid-century ranches. Most are older than 1978.',
    },
    {
      q: 'Is the whole town a local historic district?',
      a: 'No. The Hopedale Village Historic District is on the National Register, which is an honor and not a set of rules for private owners. Local rules differ, so ask the town about your address.',
    },
    {
      q: 'Which service should I start with if my house needs everything?',
      a: 'Usually exterior first, since weather protection comes first, then interiors and cabinets. A painter can help set the order after seeing the property.',
    },
    {
      q: 'What should I send when I ask for a Hopedale painting estimate?',
      a: 'Use the online form on this site. Describe the work, the age of the building and include photos if you can.',
    },
    {
      q: 'Do you paint businesses as well as homes?',
      a: 'Yes. Commercial painting is one of the four services, and the commercial page covers occupied-space scheduling for Hopedale storefronts and offices.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Hopedale',
      href: '/hopedale/interior-painting',
      note: 'Plaster, trim and lead-safe prep.',
    },
    {
      label: 'Exterior painting in Hopedale',
      href: '/hopedale/exterior-painting',
      note: 'Clapboard, shade and freeze-thaw wear.',
    },
    {
      label: 'Cabinet refinishing in Hopedale',
      href: '/hopedale/cabinet-refinishing',
      note: 'Keep solid boxes, change the finish.',
    },
    {
      label: 'Commercial painting in Hopedale',
      href: '/hopedale/commercial-painting',
      note: 'Storefronts and offices, scheduled around hours.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'The online form is how to start.',
    },
  ],
};

export const hopedalePages: LocalPage[] = [interior, exterior, cabinets, commercial];

export const hopedaleHub: LocalPage = hub;
