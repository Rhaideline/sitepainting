import type { LocalPage } from './types';
import { bostonPages, bostonHub } from './boston';
import { worcesterPages, worcesterHub } from './worcester';
import { cambridgePages, cambridgeHub } from './cambridge';
import { lowellPages, lowellHub } from './lowell';
import { quincyPages, quincyHub } from './quincy';
import { lynnPages, lynnHub } from './lynn';
import { lawrencePages, lawrenceHub } from './lawrence';
import { newtonPages, newtonHub } from './newton';
import { somervillePages, somervilleHub } from './somerville';
import { framinghamPages, framinghamHub } from './framingham';
import { haverhillPages, haverhillHub } from './haverhill';
import { maldenPages, maldenHub } from './malden';
import { walthamPages, walthamHub } from './waltham';
import { brooklinePages, brooklineHub } from './brookline';
import { medfordPages, medfordHub } from './medford';
import { weymouthPages, weymouthHub } from './weymouth';
import { peabodyPages, peabodyHub } from './peabody';
import { methuenPages, methuenHub } from './methuen';
import { arlingtonPages, arlingtonHub } from './arlington';
import { salemPages, salemHub } from './salem';
import { billericaPages, billericaHub } from './billerica';
import { leominsterPages, leominsterHub } from './leominster';
import { beverlyPages, beverlyHub } from './beverly';
import { marlboroughPages, marlboroughHub } from './marlborough';
import { fitchburgPages, fitchburgHub } from './fitchburg';
import { woburnPages, woburnHub } from './woburn';
import { braintreePages, braintreeHub } from './braintree';
import { shrewsburyPages, shrewsburyHub } from './shrewsbury';
import { andoverPages, andoverHub } from './andover';
import { natickPages, natickHub } from './natick';
import { watertownPages, watertownHub } from './watertown';
import { chelmsfordPages, chelmsfordHub } from './chelmsford';
import { randolphPages, randolphHub } from './randolph';
import { lexingtonPages, lexingtonHub } from './lexington';
import { franklinPages, franklinHub } from './franklin';
import { dracutPages, dracutHub } from './dracut';
import { tewksburyPages, tewksburyHub } from './tewksbury';
import { norwoodPages, norwoodHub } from './norwood';
import { needhamPages, needhamHub } from './needham';
import { northAndoverPages, northAndoverHub } from './north-andover';
import { milfordPages, milfordHub } from './milford';
import { gloucesterPages, gloucesterHub } from './gloucester';
import { melrosePages, melroseHub } from './melrose';
import { wellesleyPages, wellesleyHub } from './wellesley';
import { stoughtonPages, stoughtonHub } from './stoughton';
import { burlingtonPages, burlingtonHub } from './burlington';
import { miltonPages, miltonHub } from './milton';
import { saugusPages, saugusHub } from './saugus';
import { danversPages, danversHub } from './danvers';
import { belmontPages, belmontHub } from './belmont';
import { wakefieldPages, wakefieldHub } from './wakefield';
import { walpolePages, walpoleHub } from './walpole';
import { readingPages, readingHub } from './reading';
import { dedhamPages, dedhamHub } from './dedham';
import { westfordPages, westfordHub } from './westford';
import { actonPages, actonHub } from './acton';
import { cantonPages, cantonHub } from './canton';
import { stonehamPages, stonehamHub } from './stoneham';
import { winchesterPages, winchesterHub } from './winchester';
import { gardnerPages, gardnerHub } from './gardner';
import { hudsonPages, hudsonHub } from './hudson';
import { holdenPages, holdenHub } from './holden';
import { sudburyPages, sudburyHub } from './sudbury';
import { concordPages, concordHub } from './concord';
import { graftonPages, graftonHub } from './grafton';
import { westboroughPages, westboroughHub } from './westborough';
import { hopkintonPages, hopkintonHub } from './hopkinton';
import { foxboroughPages, foxboroughHub } from './foxborough';
import { sharonPages, sharonHub } from './sharon';
import { ashlandPages, ashlandHub } from './ashland';
import { newburyportPages, newburyportHub } from './newburyport';
import { amesburyPages, amesburyHub } from './amesbury';
import { bellinghamPages, bellinghamHub } from './bellingham';
import { websterPages, websterHub } from './webster';
import { northbridgePages, northbridgeHub } from './northbridge';
import { auburnPages, auburnHub } from './auburn';
import { clintonPages, clintonHub } from './clinton';
import { northboroughPages, northboroughHub } from './northborough';
import { hollistonPages, hollistonHub } from './holliston';
import { bedfordPages, bedfordHub } from './bedford';
import { uxbridgePages, uxbridgeHub } from './uxbridge';
import { ipswichPages, ipswichHub } from './ipswich';
import { millburyPages, millburyHub } from './millbury';
import { waylandPages, waylandHub } from './wayland';
import { medwayPages, medwayHub } from './medway';
import { oxfordPages, oxfordHub } from './oxford';
import { charltonPages, charltonHub } from './charlton';
import { medfieldPages, medfieldHub } from './medfield';
import { spencerPages, spencerHub } from './spencer';
import { wrenthamPages, wrenthamHub } from './wrentham';
import { westonPages, westonHub } from './weston';
import { lunenburgPages, lunenburgHub } from './lunenburg';
import { dudleyPages, dudleyHub } from './dudley';
import { norfolkPages, norfolkHub } from './norfolk';
import { grotonPages, grotonHub } from './groton';
import { leicesterPages, leicesterHub } from './leicester';
import { holbrookPages, holbrookHub } from './holbrook';
import { maynardPages, maynardHub } from './maynard';
import { southboroughPages, southboroughHub } from './southborough';
import { littletonPages, littletonHub } from './littleton';
import { suttonPages, suttonHub } from './sutton';
import { rutlandPages, rutlandHub } from './rutland';
import { salisburyPages, salisburyHub } from './salisbury';
import { blackstonePages, blackstoneHub } from './blackstone';
import { douglasPages, douglasHub } from './douglas';
import { ayerPages, ayerHub } from './ayer';
import { lancasterPages, lancasterHub } from './lancaster';
import { millisPages, millisHub } from './millis';
import { sterlingPages, sterlingHub } from './sterling';
import { uptonPages, uptonHub } from './upton';
import { westBoylstonPages, westBoylstonHub } from './west-boylston';
import { shirleyPages, shirleyHub } from './shirley';
import { rockportPages, rockportHub } from './rockport';
import { stowPages, stowHub } from './stow';
import { lincolnPages, lincolnHub } from './lincoln';
import { harvardPages, harvardHub } from './harvard';
import { ashburnhamPages, ashburnhamHub } from './ashburnham';
import { mendonPages, mendonHub } from './mendon';
import { doverPages, doverHub } from './dover';
import { hopedalePages, hopedaleHub } from './hopedale';
import { boltonPages, boltonHub } from './bolton';
import { boxboroughPages, boxboroughHub } from './boxborough';
import { carlislePages, carlisleHub } from './carlisle';
import { paxtonPages, paxtonHub } from './paxton';
import { boylstonPages, boylstonHub } from './boylston';
import { sherbornPages, sherbornHub } from './sherborn';
import { princetonPages, princetonHub } from './princeton';
import { berlinPages, berlinHub } from './berlin';

/* Registry of rewritten town pages. Generated by the rewrite run; do not hand-edit.
 * Towns not listed keep the old template, so nothing 404s while the rewrite rolls out. */

const PAGES: LocalPage[] = [
  ...bostonPages,
  ...worcesterPages,
  ...cambridgePages,
  ...lowellPages,
  ...quincyPages,
  ...lynnPages,
  ...lawrencePages,
  ...newtonPages,
  ...somervillePages,
  ...framinghamPages,
  ...haverhillPages,
  ...maldenPages,
  ...walthamPages,
  ...brooklinePages,
  ...medfordPages,
  ...weymouthPages,
  ...peabodyPages,
  ...methuenPages,
  ...arlingtonPages,
  ...salemPages,
  ...billericaPages,
  ...leominsterPages,
  ...beverlyPages,
  ...marlboroughPages,
  ...fitchburgPages,
  ...woburnPages,
  ...braintreePages,
  ...shrewsburyPages,
  ...andoverPages,
  ...natickPages,
  ...watertownPages,
  ...chelmsfordPages,
  ...randolphPages,
  ...lexingtonPages,
  ...franklinPages,
  ...dracutPages,
  ...tewksburyPages,
  ...norwoodPages,
  ...needhamPages,
  ...northAndoverPages,
  ...milfordPages,
  ...gloucesterPages,
  ...melrosePages,
  ...wellesleyPages,
  ...stoughtonPages,
  ...burlingtonPages,
  ...miltonPages,
  ...saugusPages,
  ...danversPages,
  ...belmontPages,
  ...wakefieldPages,
  ...walpolePages,
  ...readingPages,
  ...dedhamPages,
  ...westfordPages,
  ...actonPages,
  ...cantonPages,
  ...stonehamPages,
  ...winchesterPages,
  ...gardnerPages,
  ...hudsonPages,
  ...holdenPages,
  ...sudburyPages,
  ...concordPages,
  ...graftonPages,
  ...westboroughPages,
  ...hopkintonPages,
  ...foxboroughPages,
  ...sharonPages,
  ...ashlandPages,
  ...newburyportPages,
  ...amesburyPages,
  ...bellinghamPages,
  ...websterPages,
  ...northbridgePages,
  ...auburnPages,
  ...clintonPages,
  ...northboroughPages,
  ...hollistonPages,
  ...bedfordPages,
  ...uxbridgePages,
  ...ipswichPages,
  ...millburyPages,
  ...waylandPages,
  ...medwayPages,
  ...oxfordPages,
  ...charltonPages,
  ...medfieldPages,
  ...spencerPages,
  ...wrenthamPages,
  ...westonPages,
  ...lunenburgPages,
  ...dudleyPages,
  ...norfolkPages,
  ...grotonPages,
  ...leicesterPages,
  ...holbrookPages,
  ...maynardPages,
  ...southboroughPages,
  ...littletonPages,
  ...suttonPages,
  ...rutlandPages,
  ...salisburyPages,
  ...blackstonePages,
  ...douglasPages,
  ...ayerPages,
  ...lancasterPages,
  ...millisPages,
  ...sterlingPages,
  ...uptonPages,
  ...westBoylstonPages,
  ...shirleyPages,
  ...rockportPages,
  ...stowPages,
  ...lincolnPages,
  ...harvardPages,
  ...ashburnhamPages,
  ...mendonPages,
  ...doverPages,
  ...hopedalePages,
  ...boltonPages,
  ...boxboroughPages,
  ...carlislePages,
  ...paxtonPages,
  ...boylstonPages,
  ...sherbornPages,
  ...princetonPages,
  ...berlinPages,
];

const HUBS: LocalPage[] = [
  bostonHub,
  worcesterHub,
  cambridgeHub,
  lowellHub,
  quincyHub,
  lynnHub,
  lawrenceHub,
  newtonHub,
  somervilleHub,
  framinghamHub,
  haverhillHub,
  maldenHub,
  walthamHub,
  brooklineHub,
  medfordHub,
  weymouthHub,
  peabodyHub,
  methuenHub,
  arlingtonHub,
  salemHub,
  billericaHub,
  leominsterHub,
  beverlyHub,
  marlboroughHub,
  fitchburgHub,
  woburnHub,
  braintreeHub,
  shrewsburyHub,
  andoverHub,
  natickHub,
  watertownHub,
  chelmsfordHub,
  randolphHub,
  lexingtonHub,
  franklinHub,
  dracutHub,
  tewksburyHub,
  norwoodHub,
  needhamHub,
  northAndoverHub,
  milfordHub,
  gloucesterHub,
  melroseHub,
  wellesleyHub,
  stoughtonHub,
  burlingtonHub,
  miltonHub,
  saugusHub,
  danversHub,
  belmontHub,
  wakefieldHub,
  walpoleHub,
  readingHub,
  dedhamHub,
  westfordHub,
  actonHub,
  cantonHub,
  stonehamHub,
  winchesterHub,
  gardnerHub,
  hudsonHub,
  holdenHub,
  sudburyHub,
  concordHub,
  graftonHub,
  westboroughHub,
  hopkintonHub,
  foxboroughHub,
  sharonHub,
  ashlandHub,
  newburyportHub,
  amesburyHub,
  bellinghamHub,
  websterHub,
  northbridgeHub,
  auburnHub,
  clintonHub,
  northboroughHub,
  hollistonHub,
  bedfordHub,
  uxbridgeHub,
  ipswichHub,
  millburyHub,
  waylandHub,
  medwayHub,
  oxfordHub,
  charltonHub,
  medfieldHub,
  spencerHub,
  wrenthamHub,
  westonHub,
  lunenburgHub,
  dudleyHub,
  norfolkHub,
  grotonHub,
  leicesterHub,
  holbrookHub,
  maynardHub,
  southboroughHub,
  littletonHub,
  suttonHub,
  rutlandHub,
  salisburyHub,
  blackstoneHub,
  douglasHub,
  ayerHub,
  lancasterHub,
  millisHub,
  sterlingHub,
  uptonHub,
  westBoylstonHub,
  shirleyHub,
  rockportHub,
  stowHub,
  lincolnHub,
  harvardHub,
  ashburnhamHub,
  mendonHub,
  doverHub,
  hopedaleHub,
  boltonHub,
  boxboroughHub,
  carlisleHub,
  paxtonHub,
  boylstonHub,
  sherbornHub,
  princetonHub,
  berlinHub,
];

export const LOCAL_PAGES: Record<string, LocalPage> = Object.fromEntries(PAGES.map((p) => [p.key, p]));
export const LOCAL_HUBS: Record<string, LocalPage> = Object.fromEntries(HUBS.map((p) => [p.key, p]));

export const getLocalPage = (city: string, service: string): LocalPage | undefined =>
  LOCAL_PAGES[`${city}/${service}`];
export const getLocalHub = (city: string): LocalPage | undefined => LOCAL_HUBS[city];
