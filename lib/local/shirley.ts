import type { CityProfile, LocalPage, PermitFact } from './types';

/*
 * SHIRLEY, MA: local content.
 *
 * Sources opened for this town:
 *  - Wikipedia, Shirley, Massachusetts: Middlesex County, 15.9 sq mi, bounded by
 *    the Squannacook and Nashua rivers, Mulpus Brook and Catacunemaug Brook,
 *    Spruce Swamp and Tophet Swamp, ZIP 01464 (Devens 01434), Shirley Shaker
 *    Village (1793-1908) inside the MCI-Shirley grounds, MBTA Fitchburg Line
 *    stop, Shirley Center and Shirley Village historic districts, paper mill
 *    about 1790 and cotton mills from 1812, Ayer Shirley Regional schools.
 *  - Wikipedia, Shirley Center Historic District: 1753 common with five roads
 *    (Brown, Center, Horsepond, Parker and Whitney) radiating from it.
 *  - EPA Renovation, Repair and Painting Program page (epa.gov), opened.
 * No local historic district paint review was confirmed, so no such claim is made.
 */

const RRP: PermitFact = {
  authority: 'U.S. EPA Renovation, Repair and Painting (RRP) Program',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'EPA’s RRP Rule requires anyone paid to disturb painted surfaces in housing, childcare facilities and preschools built before 1978 to be certified, with workers trained in lead-safe practices, and the page says this includes all firms, even sole proprietorships.',
    'The page says the rule generally does not apply to homeowners working on their own pre-1978 home, but it does apply if you rent all or part of the home, run a childcare center in it, or buy, renovate and sell homes for profit.',
    'A landlord or property management company must follow the rule when work disturbs paint in a pre-1978 rental.',
    'EPA lists Massachusetts among the states authorized to run their own programs, so confirm the state’s own requirements before an older-home project begins.',
  ],
};

const RRP_RENTAL: PermitFact = {
  authority: 'U.S. EPA RRP Program (rentals and child-occupied space)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'Property managers whose firms perform, offer or claim to perform paint-disturbing work in a pre-1978 residential building must become lead-safe certified firms.',
    'If a pre-1978 home is rented, EPA says the landlord or property management company must comply when work disturbs paint.',
    'Operating a childcare center in a pre-1978 building puts renovations there under the rule as well.',
  ],
};

const RRP_OVERVIEW: PermitFact = {
  authority: 'EPA guidance for homeowners hiring painters',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'EPA recommends that homeowners hire a lead-safe certified contractor for work on a pre-1978 home.',
    'Training providers for the certification must be accredited by EPA or an authorized state program.',
  ],
};

const RRP_FACADE: PermitFact = {
  authority: 'U.S. EPA RRP Program (exterior and mill-era housing)',
  sourceUrl: 'https://www.epa.gov/lead/renovation-repair-and-painting-program',
  sourceLabel: 'epa.gov: Renovation, Repair and Painting Program',
  rules: [
    'EPA says any renovation, repair or painting project in a pre-1978 home that has lead-based paint can easily create dangerous lead dust, and that roughly three-quarters of U.S. homes built before 1978 still contain some.',
    'A paid contractor who scrapes or sands pre-1978 siding, trim or porch parts must be a lead-safe certified firm.',
    'Childcare facilities and preschools built before 1978 may be renovated only by lead-safe certified firms.',
    'Massachusetts runs its own authorized program, so the state’s requirements sit on top of this federal page.',
  ],
};

export const shirleyProfile: CityProfile = {
  slug: 'shirley',
  county: 'Middlesex County',
  zips: ['01464', '01434 (Devens)'],
  areas: ['Shirley Center', 'Shirley Village', 'Shirley Shaker Village site', 'the Devens portion'],
  housing:
    'Shirley has two historic cores. Shirley Center grew around a 1753 common with five roads (Brown, Center, Horsepond, Parker and Whitney) running out of it, and holds the meeting house and old town hall. Shirley Village, along Main and Front Streets, was the mill village: a paper mill about 1790 and the first of seven cotton mills in 1812 brought worker housing and commercial blocks. Around both sit mid-century capes and ranches, colonials and newer homes on wooded lots, so one street can mix an antique frame house with a house from the 1960s or 1970s.',
  ground:
    'The town is bounded by the Squannacook and Nashua rivers and holds Mulpus Brook, Catacunemaug Brook, Spruce Swamp and Tophet Swamp. Land is low, wooded and wet in places, with only a sliver of open water, so shaded walls stay damp, moss and mildew build on north faces, and winter freeze and thaw works on wood siding, trim and porch parts.',
  landmarks: [
    'Shirley Center Historic District and the 1753 common',
    'Shirley Village Historic District (Main and Front Streets)',
    'Shirley Meeting House',
    'Hazen Memorial Library',
    'Shirley Shaker Village remains (1793 to 1908) on the MCI-Shirley grounds',
    'Fredonian Nature Center and Benjamin Hill Recreation Area',
    'Farandnear Reservation and Whitley Park',
    'Shirley stop on the MBTA Fitchburg Line',
  ],
  roads: ['Main Street', 'Front Street', 'Parker Road', 'Brown Road', 'Center Road', 'Horsepond Road', 'Whitney Road'],
  permits: [RRP],
};

/* ────────────────────────────────────────────────────────────────────────── */

const interior: LocalPage = {
  key: 'shirley/interior-painting',
  title: 'Interior Painting in Shirley, MA: Antique to 1970s',
  description:
    'Interior painting for Shirley MA homes: antique plaster near the Center, mill-village rooms, 1960s-70s ranches, lead-safe prep and what to ask.',
  h1: 'Interior Painting for Shirley, Massachusetts Homes',
  lede:
    'Walls, ceilings and trim painted with the age of the house in mind, whether it faces the 1753 common or sits on a wooded ranch lot.',
  intro: [
    'Interior painting in Shirley starts with one question: how old is the house? The town has two historic cores, Shirley Center around its 1753 common and Shirley Village along Main and Front Streets, where mill housing went up after a paper mill opened about 1790 and cotton mills followed from 1812. Around them are capes, ranches and colonials from the mid-twentieth century onward. A bedroom in a farmhouse near Parker Road and a bedroom in a 1970s ranch need different prep, even when the color is identical.',
    'This page is for homeowners and landlords who want to know what interior work actually involves here: how old plaster and layered trim get handled, when lead-safe practices apply, and what to ask before anyone opens a can. To start, send the online form for a free estimate; details go through the form and chat.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Three Kinds of Shirley Interiors',
      paragraphs: [
        'Antique houses around Shirley Center often have plaster walls that have been skim-coated, wallpapered and repainted for generations. Surfaces ripple, corners are not square, and the trim has many coats. Good painting here is mostly patient repair: cutting out loose plaster, bridging hairline cracks and sanding trim so the profile of old moldings is not buried.',
        'Mill-village houses near Main and Front Streets tend to be compact, with narrow stairs, tall windows and trim that has been painted many times. Rooms are smaller, so dark colors read heavier, and stairwells need real protection planning.',
        'The mid-century capes, ranches and colonials on the surrounding roads usually have drywall, flat ceilings and builder-grade trim. Work there is faster to prep, but the finish quality depends on repairing nail pops, patching old picture-hook holes and choosing sheens that suit how the room is used.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Check in Your Rooms Before Choosing Colors',
      intro: 'A quick walk-through with this list tells you how much prep your house will need.',
      items: [
        'Press a thumb along ceiling cracks: do they flex or crumble? Crumbling plaster needs repair, not paint.',
        'Look for brown rings or bubbling on ceilings below bathrooms or under the roof line.',
        'Check window trim for gaps where the casing pulled away from the wall.',
        'Tap suspicious wall patches; a hollow sound can mean loose plaster or old patch work.',
        'Note stains on exterior-facing walls that return after painting, which point to moisture rather than a paint problem.',
        'Find out whether any trim is original wood with many coats or newer painted composite.',
        'Decide which rooms will be used while work happens, so access and furniture moves are planned.',
      ],
    },
    {
      kind: 'permit',
      heading: 'Lead-Safe Work in Pre-1978 Shirley Houses',
      intro:
        'A large share of Shirley’s housing was built before 1978, and the federal rule for older homes matters most on trim, doors and windows, where lead paint was often used.',
      permit: RRP,
    },
    {
      kind: 'steps',
      heading: 'One Shirley Room, Start to Walk-Through',
      intro: 'The sequence we describe to Shirley homeowners, so nothing is a surprise on the day.',
      steps: [
        {
          title: 'Walk the room and mark every defect',
          desc: 'Cracks, nail pops, stains, open caulk lines and loose trim are marked before any prep starts, so the scope matches what is really on the walls.',
        },
        {
          title: 'Move, cover and mask',
          desc: 'Furniture goes to the center of the room and gets covered, floors get protected, outlets and fixtures are taped. In a small mill-village room this step takes real planning.',
        },
        {
          title: 'Repair and sand',
          desc: 'Patches are set and sanded flush. On older houses, loose paint is removed with lead-safe methods when the home calls for them.',
        },
        {
          title: 'Prime where it matters',
          desc: 'Stained areas, bare patches and drastic color changes get primer. Water stains need the source fixed first or they come back through.',
        },
        {
          title: 'Cut in, roll and recoat',
          desc: 'Ceilings first, then walls, then trim, with enough coats to cover evenly and a final check under raking light.',
        },
        {
          title: 'Pull tape, clean and walk through',
          desc: 'Masking comes off while the paint is still workable, debris is cleaned, and you check each room before work is considered finished.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Sheen Choices for Shirley Rooms, Compared',
      intro: 'Sheen affects how forgiving a wall looks, and old plaster is not forgiving.',
      columns: ['Sheen', 'Best for', 'Watch out for'],
      rows: [
        ['Flat or matte', 'Ceilings and uneven antique plaster walls, because it hides ripples.', 'Marks easily, so it is a poor choice for hallways and kids’ rooms.'],
        ['Eggshell', 'Living rooms and bedrooms in ranches and colonials.', 'Shows roller marks if the wall was patched without priming.'],
        ['Satin', 'Kitchens, baths and mudrooms where steam and hands are constant.', 'Highlights wall flaws, so repair work has to be better.'],
        ['Semi-gloss', 'Doors, window casings and baseboards, in both antique and newer houses.', 'Reveals every brush stroke and scratch, so prep matters most here.'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Problems We Look for in Older Shirley Rooms',
      items: [
        {
          title: 'Damp corners on north walls',
          text: 'Shirley’s wooded, wet land keeps shaded walls cool and damp. Interior corners can show mildew that no coat of paint will hold over; the moisture source has to be found first.',
        },
        {
          title: 'Layered trim that has lost its detail',
          text: 'Many coats over old moldings round off their edges. Stripping or careful sanding brings some profile back before the new coat goes on.',
        },
        {
          title: 'Stairwell and ceiling height',
          text: 'Antique stairs and tall ceilings need staging, not a ladder balanced on a landing. Access is a real part of the scope.',
        },
        {
          title: 'Wallpaper hiding plaster damage',
          text: 'Old paper often covers cracks. Removal tells you what is underneath, and it is better to learn that before painting than after.',
        },
      ],
    },
    {
      kind: 'seasons',
      heading: 'Planning Interior Work Around the Shirley Year',
      items: [
        {
          title: 'Winter rooms: closed windows, slow air',
          text: 'Closed windows mean slow ventilation, so ask about low-odor products and drying time. Heated rooms dry well.',
        },
        {
          title: 'Spring damp in basements and baths',
          text: 'Damp weather can slow drying in bathrooms and basements; watch humidity before scheduling.',
        },
        {
          title: 'Summer: windows open, furniture out',
          text: 'Open windows speed drying, and it is the easiest season for moving furniture to a porch or garage.',
        },
        {
          title: 'October rooms before guests arrive',
          text: 'A good time before the holidays, with enough ventilation to dry fresh coats comfortably.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Does lead paint matter for interior painting in a Shirley house built before 1978?',
      a: 'It can. EPA’s RRP Rule requires paid contractors who disturb paint in pre-1978 housing to be certified and use lead-safe practices, and homeowners working on their own home are generally outside the rule unless they rent part of it. Ask any painter about their certification before work begins.',
    },
    {
      q: 'Can old plaster in a house near Shirley Center be painted over directly?',
      a: 'Only if it is sound. Loose or crumbling plaster should be repaired first, and bare patches primed so the finish does not flash. Painting over failing plaster tends to peel within a season or two.',
    },
    {
      q: 'How do I pick a trim color for an antique Shirley house?',
      a: 'Start with the architecture. Many older New England houses look best with a slightly lighter or warmer trim than the walls. Test samples on a small area and check them at different times of day before committing.',
    },
    {
      q: 'Should I move out of the house while rooms are painted?',
      a: 'Most people stay. Rooms are worked in a planned order, windows are opened for ventilation and low-odor products are available. People with respiratory problems or newborns may prefer to stay elsewhere for a day or two.',
    },
    {
      q: 'What causes paint to bubble in a bathroom in an older Shirley home?',
      a: 'Usually steam with weak ventilation, or moisture coming through the wall. Fixing the fan, caulking and any leak comes first; then a moisture-tolerant primer and finish can last.',
    },
  ],
  links: [
    {
      label: 'Exterior painting in Shirley',
      href: '/shirley/exterior-painting',
      note: 'Siding, trim and the damp, wooded conditions outside the same houses.',
    },
    {
      label: 'Cabinet refinishing in Shirley',
      href: '/shirley/cabinet-refinishing',
      note: 'Kitchen cabinets often get done with the walls around them.',
    },
    {
      label: 'Lead paint in older Massachusetts homes',
      href: '/blog/lead-paint-older-massachusetts-homes',
      note: 'A longer guide to what pre-1978 paint means for a project.',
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
  key: 'shirley/exterior-painting',
  title: 'Exterior Painting in Shirley, MA: Wet, Wooded Lots',
  description:
    'Exterior painting in Shirley MA: siding and trim in damp, wooded river-country conditions, prep for old paint, and when to schedule work.',
  h1: 'Exterior House Painting in Shirley, MA',
  lede:
    'Siding, trim, doors and porches painted for a town hemmed in by two rivers, brooks and swamp, where shade and moisture decide how long a coat lasts.',
  intro: [
    'Exterior paint in Shirley lives in a damp place. The town is bounded by the Squannacook and Nashua rivers and has Mulpus Brook, Catacunemaug Brook, Spruce Swamp and Tophet Swamp inside its limits. Add dense tree cover on many lots and you get north and east walls that dry slowly, moss on shingles and mildew on trim long before the paint itself fails.',
    'The houses vary just as much as the ground. Antique farmhouses around Shirley Center, mill-era buildings along Main and Front Streets, and capes and ranches on wooded roads all take paint differently. This page explains what an exterior job involves in Shirley and what to ask a painter before scaffolding goes up.',
  ],
  sections: [
    {
      kind: 'prose',
      heading: 'Why Shade and Standing Water Shorten Paint Life Here',
      paragraphs: [
        'Paint fails first where moisture lingers. On a Shirley lot ringed by pines and oaks, the north wall might see sun for only a few hours in winter. Damp wood swells, paint blisters and green growth settles into the film. Cleaning and treating the growth is usually the first step; painting over it only buries it.',
        'Low, wet ground matters too. Where soil stays soggy near brooks or swamp edges, splash from rain bounces off the ground onto lower clapboards. The bottom course rots and flakes first. A gap between soil and siding, and gutters that carry roof water away, help any paint last longer.',
        'Freeze and thaw does the rest. Water that gets into end grain or open joints freezes, expands and lifts paint off in sheets. A good exterior job seals those weak spots before it covers them.',
      ],
    },
    {
      kind: 'cards',
      heading: 'What Each Shirley House Type Asks of a Painter',
      items: [
        {
          title: 'Antique farmhouse clapboards',
          text: 'Many coats of paint, soft old wood and nail holes that have opened. Prep means careful scraping, spot priming and filling, and sometimes replacing a few boards.',
        },
        {
          title: 'Mill-village houses and commercial blocks',
          text: 'Tight lots, close neighbors and porches. Access, masking and protecting plantings take as much planning as brush work.',
        },
        {
          title: 'Capes and ranches with older siding',
          text: 'Often wood, aluminum or vinyl siding. Wood needs scraping and priming; metal and vinyl need cleaning and a paint made for the surface.',
        },
        {
          title: 'Newer homes on wooded lots',
          text: 'Composite or fiber cement trim is common. It tolerates moisture better but still needs a clean, sound surface and the right paint.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Scraping Old Paint on Pre-1978 Shirley Exteriors',
      intro:
        'Exterior scraping and sanding is where lead dust ends up in soil, around foundations and on lawns where children play.',
      permit: RRP_FACADE,
    },
    {
      kind: 'steps',
      heading: 'From Wash to Final Coat on a Shirley House',
      intro: 'The order of work matters more than the speed of it.',
      steps: [
        {
          title: 'Look at the whole envelope first',
          desc: 'Walk the house in daylight to find rot, failed caulk, loose trim and gutters that soak the walls. Paint cannot fix any of those.',
        },
        {
          title: 'Wash and treat growth',
          desc: 'Mildew and moss are cleaned with a soft wash or hand work, then the wall is rinsed and given time to dry.',
        },
        {
          title: 'Scrape, sand and repair',
          desc: 'Loose paint comes off, rotten wood is replaced or filled, and nail holes and joints are closed. Pre-1978 houses call for lead-safe methods.',
        },
        {
          title: 'Spot prime bare wood, then prime fully where needed',
          desc: 'Bare areas get primer so topcoats cure evenly. Full priming makes sense if the old coating is chalky or the color is changing a lot.',
        },
        {
          title: 'Caulk the joints that should move',
          desc: 'Gaps at trim and corners are sealed with a flexible caulk, not left open or filled with something rigid.',
        },
        {
          title: 'Two topcoats and a close look',
          desc: 'Two coats of exterior paint are standard on bare or repaired surfaces. A final walk catches misses and drips.',
        },
      ],
    },
    {
      kind: 'compare',
      heading: 'Siding Types Found in Shirley, Side by Side',
      columns: ['Siding', 'Typical prep', 'Where moisture hurts it'],
      rows: [
        ['Wood clapboard', 'Scrape, spot prime, caulk, two coats of exterior paint.', 'Bottom courses near the ground and joints at windows.'],
        ['Wood shingle', 'Wash, spot prime, and use a coating that lets the wood breathe.', 'Shaded faces where moss grows between shingles.'],
        ['Aluminum', 'Clean, remove chalk, use a paint made for metal.', 'Dents and gaps where water collects behind panels.'],
        ['Vinyl', 'Wash only; paint only if the manufacturer allows it and with light colors.', 'Heat warping if too dark a color is used.'],
        ['Fiber cement or composite trim', 'Clean, prime cut edges, topcoat.', 'Unsealed cut ends and joints.'],
      ],
    },
    {
      kind: 'seasons',
      heading: 'The Shirley Painting Calendar',
      intro: 'Paint needs dry surfaces and moderate temperatures, and Shirley’s damp ground shortens the good window.',
      items: [
        {
          title: 'Late May and June: wood still drying',
          text: 'Wood is still drying from the thaw, so check moisture before painting. Late May and June are usually the first dependable weeks.',
        },
        {
          title: 'July and August: damp dawns, hot afternoons',
          text: 'Long days help, but shaded walls can stay damp at dawn. Avoid painting in direct afternoon sun on south faces.',
        },
        {
          title: 'September into October: the cleanest stretch',
          text: 'Often the best stretch: dry days, cool nights, no pollen. Overnight temperature needs to stay within the paint label’s limits.',
        },
        {
          title: 'Deep winter: plan, do not paint',
          text: 'Not for exterior painting. Use the season to plan, compare estimates and choose colors.',
        },
      ],
    },
    {
      kind: 'checklist',
      heading: 'Walk Around Your Shirley Property Before You Hire',
      items: [
        'Look at the lowest siding course on each wall for soft spots, using a screwdriver tip to test.',
        'Check where gutter downspouts empty and whether water runs against the foundation.',
        'Notice which walls stay green or dark, and trim back brush that blocks sun and air.',
        'Look for peeling at window sills and door thresholds, where water collects.',
        'Check the age of the house and whether children or renters live in it, which affects lead-safe rules.',
        'Ask each painter how they handle mildew, caulk and repair before painting.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Why does the north side of my Shirley house need painting before the rest?',
      a: 'That side gets the least sun and stays damp, so mildew grows and paint breaks down faster. Cleaning, repair and a quality exterior coat help, and trimming back nearby growth lets the wall dry.',
    },
    {
      q: 'Can I paint over mildew or moss on my siding?',
      a: 'It is not a good idea. Growth continues under the coat and the paint peels. The wall should be washed, rinsed and dried first, and the cause of the dampness addressed.',
    },
    {
      q: 'Is it worth keeping the old clapboards on a farmhouse near Shirley Center?',
      a: 'Often yes. Old growth wood can outlast new boards if it is repaired and kept painted. Replace only boards that are rotted through, and match the profile.',
    },
    {
      q: 'Does the state or the town need to approve my exterior paint color?',
      a: 'Shirley has historic districts at the Center and the Village, but we have not confirmed that either one reviews paint color. Check with the town before work if your house is inside one.',
    },
    {
      q: 'How long should exterior paint last in a damp, wooded setting?',
      a: 'It varies with prep, exposure and product. Shaded and low walls usually wear out sooner than sunny ones, and repairing moisture sources extends the life of any coat.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Shirley',
      href: '/shirley/interior-painting',
      note: 'The inside work that often goes with a new exterior.',
    },
    {
      label: 'Best exterior paint for New England weather',
      href: '/blog/best-exterior-paint-new-england-weather',
      note: 'How paint types hold up to freeze, thaw and humidity.',
    },
    {
      label: 'Exterior painting in Hudson',
      href: '/hudson/exterior-painting',
      note: 'A nearby town with a different mix of mill and suburban housing.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Send photos and details through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const cabinets: LocalPage = {
  key: 'shirley/cabinet-refinishing',
  title: 'Cabinet Refinishing in Shirley, MA: Refinish or Replace',
  description:
    'Kitchen cabinet refinishing in Shirley MA: finishes for older and 1970s kitchens, when refinishing beats replacing, and questions to ask first.',
  h1: 'Kitchen Cabinet Refinishing in Shirley, MA',
  lede:
    'Painted and refinished cabinets for Shirley kitchens, from tight farmhouse layouts to builder-grade ranch kitchens that are still structurally sound.',
  intro: [
    'Shirley kitchens come in a few distinct kinds. Antique houses near Shirley Center often have small kitchens that were remodeled once or twice, with a mix of built-in and added cabinets. Mill-village homes along Main and Front Streets tend to have compact layouts. Capes and ranches from the mid-twentieth century, and colonials after them, usually have solid-wood or plywood boxes that have outlasted their finish.',
    'When the boxes are sound, refinishing is a sensible alternative to ripping out the kitchen. This page explains how that work goes, which kitchens are good candidates, what finishes suit them and how to decide between refinishing and replacing. Request a free estimate through the form on the site.',
  ],
  sections: [
    {
      kind: 'compare',
      heading: 'Refinish, Reface or Replace: Which Fits Your Shirley Kitchen',
      intro: 'The right answer depends on the boxes and the layout, not the door color.',
      columns: ['Option', 'Good when', 'Not good when'],
      rows: [
        ['Refinish (paint or finish existing)', 'Boxes are solid, layout works, doors are flat or have a good profile.', 'Boxes are swollen, sagging or water-damaged.'],
        ['Reface (new doors on existing boxes)', 'You want a different door style and the boxes are in good shape.', 'You want to change the layout or fix failing boxes.'],
        ['Replace', 'Layout is wrong, boxes are failing or you are enlarging the kitchen.', 'The only complaint is color or a worn finish.'],
      ],
    },
    {
      kind: 'cards',
      heading: 'Kitchens We Expect to See in Shirley',
      items: [
        {
          title: 'Farmhouse kitchens with mixed cabinets',
          text: 'Built-ins from different decades sit side by side in different woods and finishes. Refinishing can unify them under one color.',
        },
        {
          title: 'Mill-village galley kitchens',
          text: 'Narrow rooms where cabinet depth and door swing matter. Painting avoids the structural changes replacement would need.',
        },
        {
          title: '1960s and 1970s ranch kitchens',
          text: 'Often solid wood or plywood boxes with dated stain and heavy hardware. Usually good candidates for a new finish.',
        },
        {
          title: 'Newer kitchens with thermofoil or laminate',
          text: 'These need special adhesion preparation, and peeling thermofoil is often a reason to replace doors instead.',
        },
      ],
    },
    {
      kind: 'steps',
      heading: 'Inside a Cabinet Refinishing Job, Day to Day',
      intro: 'A typical sequence, adjusted to the kitchen.',
      steps: [
        {
          title: 'Number doors and remove hardware',
          desc: 'Doors, drawer fronts and hinges are labeled so everything returns to the same opening.',
        },
        {
          title: 'Degrease thoroughly',
          desc: 'Kitchens collect cooking residue. Paint will not hold over it, so surfaces are cleaned with a degreaser and rinsed.',
        },
        {
          title: 'Repair, fill and sand',
          desc: 'Dings are filled, old finish is scuffed or stripped where needed, and wood grain is filled if a smooth finish is wanted.',
        },
        {
          title: 'Prime with a bonding primer',
          desc: 'A primer made for slick or stained surfaces gives the topcoat something to hold.',
        },
        {
          title: 'Apply finish coats in controlled conditions',
          desc: 'Doors are best finished flat in a clean area, with sanding between coats for a smooth surface.',
        },
        {
          title: 'Cure, rehang and adjust',
          desc: 'Finish needs time to harden before heavy use. Doors are rehung, hardware is installed and hinges adjusted.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'What a Shirley Cabinet Finish Has to Put Up With',
      paragraphs: [
        'Cabinets take daily abuse: hot steam, grease, wet hands and knocks. Hard-wearing finishes, such as cabinet enamels and conversion-style coatings, resist that better than ordinary wall paint, though they need longer to cure. Ask how long before the doors can take normal use.',
        'Color matters more than people expect in the small kitchens common to older Shirley houses. Lighter colors bounce light in a room with one window; deep colors can work if the room has good light and the finish is well built.',
        'Open-grain woods like oak show texture through paint unless the grain is filled. Decide whether you want that texture, since it is part of the look.',
      ],
    },
    {
      kind: 'checklist',
      heading: 'Questions to Settle Before Anyone Sprays a Door',
      items: [
        'Are the cabinet boxes sound, with no swelling at the sink base or sagging shelves?',
        'Does the current layout work, or are you planning to move appliances?',
        'Is any finish peeling, which may mean thermofoil or poor earlier adhesion?',
        'Are you keeping the existing hardware, and do hinge types need upgrading?',
        'Where will doors be finished, and how will dust be kept off wet coats?',
        'How long will the kitchen be partly unusable, and where will dishes go?',
        'Does the house predate 1978, so that old paint on trim near the cabinets needs lead-safe handling?',
      ],
    },
    {
      kind: 'seasons',
      heading: 'Timing Cabinet Work in Shirley',
      items: [
        {
          title: 'Winter: dry air, cold garages',
          text: 'Heated rooms are fine, but very dry air and cold garages slow curing. Plan around dust-free indoor space.',
        },
        {
          title: 'Spring rain and finish flow',
          text: 'Rainy stretches raise humidity, which affects finish flow and drying time.',
        },
        {
          title: 'Summer humidity and slow curing',
          text: 'Humid heat can slow hardening. Open windows help, but dust and pollen come in with them.',
        },
        {
          title: 'Autumn: mild days before holiday cooking',
          text: 'Often a good balance of mild temperatures and lower humidity, and ahead of holiday cooking.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'Can 1970s Shirley kitchen cabinets with dark stain be painted white?',
      a: 'Usually yes. Dark stain needs thorough cleaning, sanding and a bonding primer, and may need extra primer coats so the stain does not bleed through the white.',
    },
    {
      q: 'Is refinishing better than replacing cabinets in an older house?',
      a: 'It depends on the condition and layout. Sound boxes in a workable layout are good candidates for refinishing; failing boxes or a wrong layout point toward replacement.',
    },
    {
      q: 'Why do some painted cabinet finishes chip?',
      a: 'Usually poor cleaning or priming, or a coating that was not meant for cabinets. Preparation determines how well any finish holds.',
    },
    {
      q: 'Can you change the cabinet doors but keep the boxes?',
      a: 'That is called refacing. It is a good option when the boxes are sound and you want a different door style, with the new doors then finished to match.',
    },
    {
      q: 'Will the kitchen smell after cabinets are finished?',
      a: 'Fresh finishes have an odor that fades as they cure. Ventilation and low-odor products help; ask how long the finish needs before closing doors for normal use.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Shirley',
      href: '/shirley/interior-painting',
      note: 'The kitchen walls, ceiling and trim around the cabinets.',
    },
    {
      label: 'Kitchen cabinet painting vs replacement',
      href: '/blog/kitchen-cabinet-painting-vs-replacement',
      note: 'A longer comparison of the two routes.',
    },
    {
      label: 'Cabinet refinishing in Marlborough',
      href: '/marlborough/cabinet-refinishing',
      note: 'A larger nearby city with a different mix of kitchens.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe your kitchen through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const commercial: LocalPage = {
  key: 'shirley/commercial-painting',
  title: 'Commercial Painting in Shirley, MA: Village Storefronts',
  description:
    'Commercial painting in Shirley MA: Main and Front Street storefronts, offices, community buildings and rental property, with work planned around occupancy.',
  h1: 'Commercial Painting for Shirley Businesses and Buildings',
  lede:
    'Storefronts, offices, rental buildings and public spaces painted around the way they are used, from Shirley Village to the roads leading out of the Center.',
  intro: [
    'Shirley is a small town, and its commercial buildings reflect that. Shirley Village along Main and Front Streets grew up around mills that began with a paper mill about 1790 and cotton mills from 1812, and the older brick and frame buildings there have been put to many uses since. The town also has a library, a meeting house, a senior center, schools shared with Ayer and a commuter rail stop on the Fitchburg Line, all of which mean public and institutional buildings need maintenance too.',
    'This page is for owners, property managers and board members who need painting done without shutting a business down. It covers how work gets scheduled around occupants, what changes with building type, and what to ask before agreeing to a scope.',
  ],
  sections: [
    {
      kind: 'steps',
      heading: 'How Occupied-Building Work Gets Scheduled',
      intro: 'Work in a space people use starts with a schedule, not a brush.',
      steps: [
        {
          title: 'Map when the space is empty',
          desc: 'Opening hours, deliveries and staff schedules decide when areas are available. Evenings, early mornings and weekends are common windows.',
        },
        {
          title: 'Split the building into zones',
          desc: 'Painting one section at a time keeps part of the business running and limits how much furniture and stock must move.',
        },
        {
          title: 'Plan odor, dust and access',
          desc: 'Low-odor products, containment for sanding and clear paths to exits and entrances keep customers and staff comfortable.',
        },
        {
          title: 'Protect fixtures and inventory',
          desc: 'Shelving, counters, equipment and floors are covered, and anything fragile is moved before work starts.',
        },
        {
          title: 'Hand back zone by zone',
          desc: 'Each area is cleaned and walked through, and returned to use before the next one starts.',
        },
      ],
    },
    {
      kind: 'cards',
      heading: 'Building Types Around Shirley, and What Each Needs',
      items: [
        {
          title: 'Mill-era commercial blocks on Main and Front Streets',
          text: 'Older brick and frame buildings with high ceilings, wide windows and surfaces that have been painted many times. Prep and access are the main work.',
        },
        {
          title: 'Small offices and professional space',
          text: 'Walls, doors and trim with quiet, quick turnaround. Often done after hours to keep working days free.',
        },
        {
          title: 'Rental and multi-unit buildings',
          text: 'Unit turnovers between tenants. Speed matters, and older buildings can fall under lead-safe rules for rentals.',
        },
        {
          title: 'Community and institutional buildings',
          text: 'Meeting spaces, libraries and senior facilities where schedules are shared with programs, and safety and low odor come first.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'Pre-1978 Rentals and Child-Occupied Space',
      intro:
        'For landlords and for anyone running a childcare business in an older building, the federal lead rule has specific reach.',
      permit: RRP_RENTAL,
    },
    {
      kind: 'compare',
      heading: 'Commercial Coatings by Surface and Use',
      columns: ['Surface', 'Coating approach', 'Reason'],
      rows: [
        ['Office and retail walls', 'Durable washable finish in eggshell or satin.', 'Handles scuffs and cleaning without showing marks.'],
        ['High-traffic corridors', 'Scrubbable finish, often semi-gloss at the lower wall.', 'Carts, bags and hands hit these areas hardest.'],
        ['Metal doors and rails', 'Primer for metal followed by a durable enamel.', 'Resists chipping and rust.'],
        ['Exterior storefront trim', 'Exterior-grade paint with careful caulking.', 'Weather, salt tracked in and sun all hit a front entrance.'],
        ['Masonry exterior', 'Breathable masonry coating after cleaning.', 'Lets moisture out so the coating does not peel.'],
      ],
    },
    {
      kind: 'checklist',
      heading: 'What to Pin Down Before Agreeing to a Commercial Scope',
      items: [
        'Which areas are available, and during which hours and days?',
        'Does the scope cover ceilings, doors, trim and exterior, or only walls?',
        'How will fixtures, shelving and stock be moved and protected?',
        'What fire-code requirements apply, such as keeping exits clear?',
        'Who has to approve colors, such as a landlord, board or franchise?',
        'Does the building date from before 1978, and is anyone renting or in child care?',
        'How will you handle a surprise such as water damage found behind old paint?',
      ],
    },
    {
      kind: 'prose',
      heading: 'Storefronts in a Walkable Village Center',
      paragraphs: [
        'Shirley Village is a place where the building’s face is part of how people find a business. Fresh paint on trim, doors and signage boards changes how a storefront reads from the street, and it is usually a modest job compared to a full renovation.',
        'Because Shirley Village is also a historic district, owners thinking about exterior changes should check with the town before choosing materials or colors. We have not confirmed what review applies, and rules differ between districts, so it is a question to ask first.',
        'Winter salt, plowed snow and wet spring conditions hit entrance trim and lower walls hardest. Detailing those areas well, with sealed joints and a durable finish, pays off.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Can a Shirley shop stay open while it is being painted?',
      a: 'Often yes, with work split into zones and scheduled around opening hours. Very small spaces may need a short closure, which is best planned in advance.',
    },
    {
      q: 'What paint is best for a busy storefront entrance?',
      a: 'An exterior-grade, durable finish with well-caulked joints and good prep. Entrances take weather, salt and constant handling, so cheaper wall paint is a false saving.',
    },
    {
      q: 'Does the lead rule reach a shop or office in an old Shirley building?',
      a: 'EPA’s RRP Rule covers housing and child-occupied facilities built before 1978. A purely commercial building is not covered as such, but rentals, apartments above a shop and childcare spaces can be.',
    },
    {
      q: 'How do I plan painting for a rental building between tenants?',
      a: 'Schedule it as part of unit turnover, define what is included, and decide on a standard color to speed repainting. Older rentals may need lead-safe practices.',
    },
    {
      q: 'Who decides the exterior color of a building in a historic district?',
      a: 'It depends on the district and the owner’s lease or association. Ask the town about review and check with the property owner before choosing.',
    },
  ],
  links: [
    {
      label: 'Commercial painting tips for Massachusetts businesses',
      href: '/blog/commercial-painting-tips-massachusetts-businesses',
      note: 'Planning, scheduling and choosing coatings for working spaces.',
    },
    {
      label: 'Exterior painting in Shirley',
      href: '/shirley/exterior-painting',
      note: 'Siding, trim and exposure for outdoor surfaces.',
    },
    {
      label: 'Commercial painting in Marlborough',
      href: '/marlborough/commercial-painting',
      note: 'A larger commercial market a short distance away.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Describe the building and your schedule through the form.',
    },
  ],
};

/* ────────────────────────────────────────────────────────────────────────── */

const hub: LocalPage = {
  key: 'shirley',
  title: 'Painting Contractor in Shirley, MA: All Four Services',
  description:
    'Painting in Shirley MA: interior, exterior, cabinet refinishing and commercial work for antique, mill-village and mid-century buildings. Free estimate.',
  h1: 'Painting Services in Shirley, Massachusetts',
  lede:
    'A town of two historic cores, wet wooded ground and mid-century neighborhoods, and what that means for the paint on your walls, siding and cabinets.',
  intro: [
    'Shirley, in Middlesex County, was incorporated in 1753 and still has a well-preserved center. Shirley Center sits around its old common with the meeting house and old town hall, while Shirley Village along Main and Front Streets grew around the mills. The town is bounded by the Squannacook and Nashua rivers, which shapes how buildings age.',
    'Mass Painters Pro serves Massachusetts with four painting services, and each has its own page for Shirley. This overview helps you decide which one fits your project and what the town’s age, ground and weather mean for it.',
  ],
  sections: [
    {
      kind: 'cards',
      heading: 'Four Services, Matched to Shirley’s Buildings',
      intro: 'Each service has a page written for how it plays out in Shirley.',
      items: [
        {
          title: 'Rooms: plaster, drywall and trim',
          text: 'Antique plaster, mill-village rooms and mid-century drywall each need their own prep. See the interior page for what to expect.',
        },
        {
          title: 'Siding, trim and wet ground',
          text: 'Shade, brooks and swamp keep siding damp. The exterior page covers siding types, prep and timing.',
        },
        {
          title: 'Kitchens: refinish or replace',
          text: 'Farmhouse, galley and ranch kitchens, and when refinishing makes sense over replacing.',
        },
        {
          title: 'Storefronts, rentals and public rooms',
          text: 'Village storefronts, offices, rentals and community buildings, painted around occupants.',
        },
      ],
    },
    {
      kind: 'prose',
      heading: 'Reading Shirley Through Its Housing',
      paragraphs: [
        'Around Shirley Center, five roads (Brown, Center, Horsepond, Parker and Whitney) run out from the 1753 common, and antique homes along them have often been repainted for generations. Their clapboards, plaster walls and many-coated trim reward careful prep.',
        'Shirley Village has a different feel: mill-era buildings, compact houses and storefronts on Main and Front Streets, which were shaped by a paper mill dating to about 1790 and cotton mills from 1812. Tight lots and shared walls make access and masking part of the job.',
        'Beyond the two cores are capes, ranches, colonials and newer homes on wooded lots. These are more uniform, but tree cover and wet ground still decide how long exterior paint lasts.',
        'Public places add to the picture. The Hazen Memorial Library, the Shirley Meeting House and the schools shared with Ayer are all buildings that need regular upkeep, and the Fitchburg Line stop brings commuters through the village every day. Painting that holds up in those places is a good guide for any owner in town: clean surfaces, sound repairs and finishes chosen for how the space is actually used.',
        'Open land shapes things as well. Fredonian Nature Center, Benjamin Hill Recreation Area, Whitley Park and the Farandnear Reservation are reminders that much of Shirley is woods and water, which is exactly the setting that keeps walls damp. Homes at the edge of that land often need more attention to north-facing siding and to gutters than houses in the village.',
      ],
    },
    {
      kind: 'seasons',
      heading: 'A Year of Painting Decisions in Shirley',
      items: [
        {
          title: 'February and March walk-arounds',
          text: 'Walk the house, list problems and gather estimates before the busy season.',
        },
        {
          title: 'Exterior start once wood is dry',
          text: 'Exterior work begins once wood has dried; interior projects can go anytime.',
        },
        {
          title: 'Shirley exterior window, July to October',
          text: 'The main exterior window, with fall often giving the cleanest conditions.',
        },
        {
          title: 'Shirley winter: rooms and kitchens first',
          text: 'Interior painting and cabinet refinishing suit the cold months.',
        },
      ],
    },
    {
      kind: 'permit',
      heading: 'The One Federal Rule Worth Knowing in Older Shirley Homes',
      intro: 'Much of the town’s housing predates 1978, so this is relevant to many projects.',
      permit: RRP_OVERVIEW,
    },
    {
      kind: 'checklist',
      heading: 'Starting a Shirley Painting Project Well',
      items: [
        'Decide which of the four services you need, and whether they should be done together.',
        'Note the age of the house or building, and whether any part is rented or used for child care.',
        'Photograph problem areas: peeling paint, stains, damp corners and worn cabinet finishes.',
        'If you live near Shirley Center or Shirley Village, check with the town about any review before changing exteriors.',
        'Ask each painter what prep they include, and how they handle older paint.',
        'Send your details through the estimate form so scope can be discussed in writing.',
      ],
    },
    {
      kind: 'steps',
      heading: 'From Estimate Request to Finished Work',
      steps: [
        {
          title: 'Send the form',
          desc: 'Describe your project, the age of the building and any known problems.',
        },
        {
          title: 'Walk the property',
          desc: 'A site visit shows what photos cannot: soft wood, damp corners and cabinet condition.',
        },
        {
          title: 'Review the written scope',
          desc: 'Check what is included, how surfaces will be prepared and how the work will be scheduled.',
        },
        {
          title: 'Schedule around weather and use',
          desc: 'Exterior work follows dry spells; interior and commercial work follows how the space is used.',
        },
        {
          title: 'Walk through at the end',
          desc: 'Inspect finished work with the painter and note anything that needs touching up.',
        },
      ],
    },
  ],
  faqs: [
    {
      q: 'What painting services are available in Shirley, MA?',
      a: 'Mass Painters Pro offers interior painting, exterior painting, cabinet refinishing and commercial painting in Shirley. You can request a free estimate with the online form.',
    },
    {
      q: 'How do I request an estimate for a house in Shirley?',
      a: 'Fill in the online estimate form with your project details. The form and chat are how to start the conversation.',
    },
    {
      q: 'Does the age of my Shirley house change how it should be painted?',
      a: 'Yes. Antique houses need careful plaster and trim prep, houses from before 1978 may involve lead-safe practices, and newer homes are more straightforward.',
    },
    {
      q: 'Why does paint wear out faster on some Shirley properties?',
      a: 'Shade and moisture. Lots near rivers, brooks and swamp, or with heavy tree cover, keep walls damp, which breeds mildew and speeds peeling.',
    },
    {
      q: 'Is it practical to pair room painting with siding work on a Shirley house?',
      a: 'Often, yes. Combining them can simplify scheduling, though exterior work depends on weather while interior work can happen any time of year.',
    },
  ],
  links: [
    {
      label: 'Interior painting in Shirley',
      href: '/shirley/interior-painting',
      note: 'Plaster, trim and lead-safe prep in older rooms.',
    },
    {
      label: 'Exterior painting in Shirley',
      href: '/shirley/exterior-painting',
      note: 'Damp, wooded lots and how siding ages.',
    },
    {
      label: 'Cabinet refinishing in Shirley',
      href: '/shirley/cabinet-refinishing',
      note: 'Refinish or replace, kitchen by kitchen.',
    },
    {
      label: 'Commercial painting in Shirley',
      href: '/shirley/commercial-painting',
      note: 'Village storefronts and occupied buildings.',
    },
    {
      label: 'Request a free estimate',
      href: '/contact',
      note: 'Start with the online form.',
    },
  ],
};

export const shirleyPages: LocalPage[] = [interior, exterior, cabinets, commercial];
export const shirleyHub: LocalPage = hub;
