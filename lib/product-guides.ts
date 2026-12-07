import type { Product } from "./types";
import { TANK_GARMENTS, baseNameOf, garmentOf } from "./product-specs";
import { sportPages } from "./taxonomy";

/**
 * "About this kind of product" copy per sport × garment family.
 *
 * General, sport-level facts only — no fabric composition, GSM or
 * certification claims. The only business figures used are the approved ones
 * (MOQ from 10 pcs per style, production from 15 days, quotation within one
 * working day). Inline links use [[label|href]].
 */

export type ProductGuide = { heading: string; paragraphs: string[] };

type LinkPart = { label: string; href: string };
const LINK_RE = /\[\[([^\]|]+)\|([^\]]+)\]\]/g;

/** Split "[[label|href]]" markup into text and link parts for rendering. */
export function splitGuideLinks(paragraph: string): (string | LinkPart)[] {
  const parts: (string | LinkPart)[] = [];
  let last = 0;
  for (const match of paragraph.matchAll(LINK_RE)) {
    const index = match.index ?? 0;
    if (index > last) parts.push(paragraph.slice(last, index));
    parts.push({ label: match[1], href: match[2] });
    last = index + match[0].length;
  }
  if (last < paragraph.length) parts.push(paragraph.slice(last));
  return parts;
}

function familyOf(product: Product): string {
  const name = garmentOf(baseNameOf(product)).name;
  if (name === "Dress with Leggings") return "skirt";
  if (name.startsWith("Goalkeeper")) return "goalkeeper";
  if (name.startsWith("Referee")) return "referee";
  if (name === "Jersey" || name === "Shooting Shirt") return "jersey";
  if (name === "Training Jersey") return "training-top";
  if (TANK_GARMENTS.has(name)) {
    const slug = product.sportSlug;
    return slug === "basketball" || slug === "volleyball" ? "jersey" : "tank-top";
  }
  if (name.endsWith("Set")) return "uniform-set";
  if (name === "Top" || name === "Training Top" || name === "Compression Top")
    return "training-top";
  if (name === "T-Shirt") return "t-shirt";
  if (name === "Shorts") return "shorts";
  if (name.includes("Pants")) return "pants";
  if (name === "Jacket" || name === "Hoodie" || name === "Sweatshirt" || name === "Windbreaker")
    return "jacket";
  if (name === "Polo Shirt") return "polo";
  if (name === "Socks") return "socks";
  return "accessories";
}

const GUIDES: Record<string, ProductGuide> = {
  // ---------------------------------------------------------------- basketball
  "basketball:jersey": {
    heading: "Custom basketball jerseys",
    paragraphs: [
      "A basketball jersey is the sleeveless or short-sleeve shirt a team wears for games and practice. Most clubs order a matching set for the whole squad, often with a reversible version for scrimmages so two teams can be told apart from one batch of shirts.",
      "Every style in the [[basketball|/basketball]] range can be produced in your team colors with your [[crest|/customization/custom-team-logos]], [[player names and numbers|/customization/custom-player-names-and-numbers]] and sponsor graphics. Home and away versions, youth and adult sizes and Slim Fit cuts can be combined in one order, with each piece made to the size on your [[roster|/customization/team-roster-ordering]].",
      "Orders start from 10 pieces per style and production runs from 15 days, with the schedule confirmed in your quotation. You approve a digital mock-up before anything is made, and the style with its print setup is kept on file so a re-order matches the first batch.",
      "See the [[basketball uniform guide|/resources/custom-basketball-uniform-guide]] for more detail, browse all [[team jerseys|/team-jerseys]], or start an [[inquiry|/inquiry]] with your style numbers and size list.",
    ],
  },
  "basketball:uniform-set": {
    heading: "Custom basketball uniform sets",
    paragraphs: [
      "A basketball uniform set pairs a jersey with matching shorts as one design. Ordering the two together keeps colors and trim consistent, which is harder to achieve when tops and bottoms are bought separately.",
      "Each piece in a [[basketball|/basketball]] set is produced to the size on your [[roster|/customization/team-roster-ordering]], so a player can take a different size top and bottom, and youth and adult sizes can sit in the same order. Your [[crest|/customization/custom-team-logos]], [[names and numbers|/customization/custom-player-names-and-numbers]] and colors are applied to both pieces.",
      "Orders start from 10 pieces per style and production runs from 15 days, with the schedule confirmed in your quotation. You approve a digital mock-up before anything is made, and the style with its print setup is kept on file so a re-order matches the first batch.",
      "For a closer look at sets across all sports, see [[team sets|/team-sets]], read the [[basketball uniform guide|/resources/custom-basketball-uniform-guide]], or start an [[inquiry|/inquiry]].",
    ],
  },
  "basketball:shorts": {
    heading: "Custom basketball shorts",
    paragraphs: [
      "Basketball shorts are cut with a longer, looser leg so players can jump and change direction freely. They are usually ordered with a jersey as a set, but many clubs add extra shorts on their own for practice.",
      "Shorts in the [[basketball|/basketball]] range are made in your [[team colors|/customization/custom-team-colors]] and can carry a number or small crest on the leg. Each pair is cut to the size on your [[roster|/customization/team-roster-ordering]], with mixed sizes allowed from 10 pieces per style.",
      "Orders start from 10 pieces per style and production runs from 15 days, with the schedule confirmed in your quotation. You approve a digital mock-up before anything is made, so lengths, colors and placement are checked in advance.",
      "Browse all [[sports shorts|/sports-shorts]] or read [[how to order|/how-to-order]].",
    ],
  },
  // --------------------------------------------------------------------- soccer
  "soccer:jersey": {
    heading: "Custom soccer jerseys",
    paragraphs: [
      "A soccer jersey is the short-sleeve or long-sleeve shirt worn for matches. Clubs usually order a home version and an away version in contrasting colors so they can always change when two kits clash.",
      "Every style in the [[soccer|/soccer]] range can be produced in your [[club colors|/customization/custom-team-colors]] with your [[crest|/customization/custom-team-logos]], [[names and numbers|/customization/custom-player-names-and-numbers]] and sponsor marks. Sizes are taken per player from your [[roster|/customization/team-roster-ordering]], so youth and adult squads can order together.",
      "Orders start from 10 pieces per style and production runs from 15 days, with the schedule confirmed in your quotation. You approve a digital mock-up before anything is made, and the style with its print setup is kept on file so a re-order matches the first batch.",
      "For the full picture read the [[soccer kit buyer's guide|/resources/custom-soccer-kits-buyers-guide]], see [[team jerseys|/team-jerseys]] for every sport, or start an [[inquiry|/inquiry]].",
    ],
  },
  "soccer:training-top": {
    heading: "Custom soccer training jerseys",
    paragraphs: [
      "A training jersey is the shirt players wear for practice, warm-ups and pre-season rather than for matches. Clubs often order more training tops than match kits because they are used several times a week and need to survive frequent washing.",
      "Training jerseys in the [[soccer|/soccer]] range are produced in your [[team colors|/customization/custom-team-colors]] with your [[crest|/customization/custom-team-logos]] and optional [[names and numbers|/customization/custom-player-names-and-numbers]]. Each piece is made to the size on your [[roster|/customization/team-roster-ordering]], from 10 pieces per style.",
      "Orders start from 10 pieces per style and production runs from 15 days, with the schedule confirmed in your quotation. You approve a digital mock-up before anything is made, and the style with its print setup is kept on file so a re-order matches the first batch.",
      "See all [[training wear|/training-wear]], read [[how to order|/how-to-order]], or start an [[inquiry|/inquiry]].",
    ],
  },
  "soccer:goalkeeper": {
    heading: "Custom goalkeeper kits",
    paragraphs: [
      "Goalkeeper jerseys, shorts and pants are made in colors that stand apart from the rest of the team, because the laws of the game require the goalkeeper to be distinguishable from outfield players and officials. Many keepers choose a long-sleeve top and padded-style designs for match days.",
      "Goalkeeper styles in the [[soccer|/soccer]] range are produced in the colors you specify, with your [[crest|/customization/custom-team-logos]] and [[names and numbers|/customization/custom-player-names-and-numbers]]. They can be ordered together with the outfield kit so everything arrives as one delivery, sized per player from your [[roster|/customization/team-roster-ordering]].",
      "Orders start from 10 pieces per style and production runs from 15 days, with the schedule confirmed in your quotation. You approve a digital mock-up before anything is made, so the goalkeeper colors can be checked against the outfield kit in advance.",
      "Read the [[soccer kit buyer's guide|/resources/custom-soccer-kits-buyers-guide]] for more on putting a full kit together, or start an [[inquiry|/inquiry]].",
    ],
  },
  "soccer:socks": {
    heading: "Custom soccer socks",
    paragraphs: [
      "Soccer socks cover the shin guards and complete the kit. They are normally ordered in the same colors as the jersey and shorts, and most teams order them together with the uniform rather than separately.",
      "Styles in the [[soccer|/soccer]] range come in different lengths, from ankle to over-calf, and can be produced in your [[team colors|/customization/custom-team-colors]]. Add them to a team order so the whole squad matches; the minimum is 10 pieces per style and sizes are confirmed with your [[quotation|/inquiry]].",
      "Orders start from 10 pieces per style and production runs from 15 days, with the schedule confirmed in your quotation. You approve a digital mock-up before anything is made, so lengths and colors can be checked in advance.",
      "See [[how to order|/how-to-order]] for the full process, or browse all [[sports shorts|/sports-shorts]] for the rest of the kit.",
    ],
  },
  // -------------------------------------------------------------- racket sports
  "racket-sports:jersey": {
    heading: "Custom badminton, table tennis and tennis jerseys",
    paragraphs: [
      "Racket-sport jerseys are cut for fast footwork and a full arm swing, so they are usually sleeveless or short-sleeve with a loose fit through the shoulders. Badminton, table tennis and tennis clubs often order one design for several squads and tell them apart by color.",
      "Jerseys in the [[racket sports|/racket-sports]] range are produced in your [[club colors|/customization/custom-team-colors]] with your [[crest|/customization/custom-team-logos]] and optional [[names and numbers|/customization/custom-player-names-and-numbers]]. Some listings are for the top only, so pair them with shorts, pants or a skirt from the same range.",
      "Sizes are taken per player from your [[roster|/customization/team-roster-ordering]], with youth and adult sizes mixed in one order.",
      "Orders start from 10 pieces per style and production runs from 15 days, with the schedule confirmed in your quotation. You approve a digital mock-up before anything is made, and the style with its print setup is kept on file so a re-order matches the first batch.",
      "See all [[team jerseys|/team-jerseys]], read [[how to order|/how-to-order]], or start an [[inquiry|/inquiry]].",
    ],
  },
  "racket-sports:pants": {
    heading: "Custom racket sports pants",
    paragraphs: [
      "Racket-sports pants are worn for warm-ups, travel and cooler halls. They are cut to allow deep lunges and quick recoveries, and clubs often order them in club colors so players look consistent off court as well as on it.",
      "Pants in the [[racket sports|/racket-sports]] range are produced to the size on your [[roster|/customization/team-roster-ordering]] and can carry your [[crest|/customization/custom-team-logos]] or club name. Order them alone or with jerseys and shorts in one team order, from 10 pieces per style.",
      "Orders start from 10 pieces per style and production runs from 15 days, with the schedule confirmed in your quotation. You approve a digital mock-up before anything is made, so lengths and colors can be checked in advance.",
      "Browse all [[sports pants|/sports-pants]], read [[how to order|/how-to-order]], or start an [[inquiry|/inquiry]].",
    ],
  },
  // -------------------------------------------------------------------- rowing
  "rowing:uniform-set": {
    heading: "Custom rowing kit",
    paragraphs: [
      "Rowing kit is built around the stroke: a long reach and rotation of the shoulders without excess fabric. Clubs commonly order fitted tops with matching bottoms, and many add a long-sleeve version for cold-weather rowing and erg sessions.",
      "Styles in the [[rowing|/rowing]] range are produced in your [[club colors|/customization/custom-team-colors]] with your [[crest|/customization/custom-team-logos]] and club graphics. Each piece is made to the size on your [[roster|/customization/team-roster-ordering]], so a whole crew from stroke to bow can order together.",
      "Orders start from 10 pieces per style and production runs from 15 days, with the schedule confirmed in your quotation. You approve a digital mock-up before anything is made, and the style with its print setup is kept on file so a re-order matches the first batch.",
      "For a closer look at sets across all sports, see [[team sets|/team-sets]], read [[how to order|/how-to-order]], or start an [[inquiry|/inquiry]].",
    ],
  },
  // ------------------------------------------------------------------- running
  "running:uniform-set": {
    heading: "Custom running sets",
    paragraphs: [
      "A running set usually pairs a singlet or shirt with shorts, giving a club or event one look for training nights and race days. Many clubs order extra sets for events so members can wear the same design year after year.",
      "Running sets are produced in your [[club colors|/customization/custom-team-colors]] with your [[logo|/customization/custom-team-logos]], optional [[member names|/customization/custom-player-names-and-numbers]] and event artwork. Sizes are taken per person from a size list, and each piece is cut individually.",
      "Orders start from 10 pieces per style and production runs from 15 days, with the schedule confirmed in your quotation. You approve a digital mock-up before anything is made, and the style with its print setup is kept on file so a re-order matches the first batch.",
      "The [[running|/running]] page lists every running style we carry. Read [[how to order|/how-to-order]] for the process, or the [[mixed-size team orders|/resources/mixed-size-team-orders-youth-adult]] guide for sizing.",
    ],
  },
  "running:shorts": {
    heading: "Custom running shorts",
    paragraphs: [
      "Running shorts are cut short and light so the leg can move freely through a full stride. They are worn on their own in summer or over tights in colder months, and clubs often order them with a matching singlet or shirt.",
      "Shorts in the [[running|/running]] range are made in your [[team colors|/customization/custom-team-colors]] and can carry a small [[logo|/customization/custom-team-logos]]. Each pair is cut to the size on your size list, from 10 pieces per style, and can be combined with other garments in one order.",
      "Orders start from 10 pieces per style and production runs from 15 days, with the schedule confirmed in your quotation. You approve a digital mock-up before anything is made, so lengths and colors can be checked in advance.",
      "Browse all [[sports shorts|/sports-shorts]], read [[how to order|/how-to-order]], or start an [[inquiry|/inquiry]].",
    ],
  },
  // ---------------------------------------------------------------- track-field
  "track-field:jersey": {
    heading: "Custom track and field jerseys",
    paragraphs: [
      "Athletics jerseys are sleeveless or short-sleeve tops made for sprinting, jumping and throwing without restriction. They are designed so a competition bib can be pinned to the chest and still be read clearly on race day.",
      "Jerseys in the [[track and field|/track-field]] range are produced in your [[team colors|/customization/custom-team-colors]] with your [[crest|/customization/custom-team-logos]] and optional [[names|/customization/custom-player-names-and-numbers]]. Each athlete receives their own size from one [[roster|/customization/team-roster-ordering]], so relay squads, jumpers and throwers can all order together.",
      "Orders start from 10 pieces per style and production runs from 15 days, with the schedule confirmed in your quotation. You approve a digital mock-up before anything is made, so colors and number placement can be checked against a bib in advance.",
      "See all [[team jerseys|/team-jerseys]], read [[how to order|/how-to-order]], or start an [[inquiry|/inquiry]].",
    ],
  },
  // ---------------------------------------------------------------- volleyball
  "volleyball:jersey": {
    heading: "Custom volleyball jerseys",
    paragraphs: [
      "Volleyball jerseys are sleeveless or short-sleeve with a close cut that stays out of the way when players spike, block and dive. Teams usually order a contrasting libero version so that player meets the rules on distinguishing colors.",
      "Jerseys in the [[volleyball|/volleyball]] range are produced in your [[team colors|/customization/custom-team-colors]] with your [[crest|/customization/custom-team-logos]], [[names and numbers|/customization/custom-player-names-and-numbers]]. Sizes are taken per player from your [[roster|/customization/team-roster-ordering]], and youth and adult sizes can be mixed in one order.",
      "For more detail read the [[volleyball uniform guide|/resources/custom-volleyball-uniforms-guide]], or browse all [[team jerseys|/team-jerseys]].",
    ],
  },
  // ------------------------------------------------------- referee / goalkeeper
  referee: {
    heading: "Custom referee uniforms",
    paragraphs: [
      "Referee jerseys and shorts are worn by officials rather than players, so they are produced in colors that stand apart from both teams. Many leagues ask officials to dress alike, which makes a group order the usual route.",
      "Referee styles are produced in the colors you need, with a [[logo|/customization/custom-team-logos]] or association mark if required. Each piece is made to the size on your [[size list|/customization/team-roster-ordering]], from 10 pieces per style, and youth and adult sizes can be combined in one order.",
      "Orders are produced from 15 days, with the schedule confirmed in your quotation, and you approve a digital mock-up before anything is made. The style and print setup are kept on file so later orders for new officials match the first batch.",
      "See [[how to order|/how-to-order]] or start an [[inquiry|/inquiry]] with your style numbers and size list.",
    ],
  },
  // ------------------------------------------------- garment-only fallbacks
  jersey: {
    heading: "Custom team jerseys",
    paragraphs: [
      "A team jersey is the shirt players wear for matches and training. It is usually sleeveless or short-sleeve and carries the club crest, player names and numbers.",
      "Every jersey can be produced in your [[team colors|/customization/custom-team-colors]] with your [[crest|/customization/custom-team-logos]] and [[names and numbers|/customization/custom-player-names-and-numbers]]. Each piece is made to the size on your [[roster|/customization/team-roster-ordering]], so youth and adult sizes can be mixed in one order.",
      "Browse all [[team jerseys|/team-jerseys]], or read [[how to order|/how-to-order]] for the full process.",
    ],
  },
  "training-top": {
    heading: "Custom training tops",
    paragraphs: [
      "Training tops are worn for practice, warm-ups and pre-season. Half-zip, crew neck and long-sleeve versions are common, and clubs usually order them in larger numbers than match kits because they are used more often.",
      "Each top is produced in your [[team colors|/customization/custom-team-colors]] with your [[crest|/customization/custom-team-logos]] and optional [[names|/customization/custom-player-names-and-numbers]]. Sizes are taken per player from a [[roster|/customization/team-roster-ordering]], from 10 pieces per style.",
      "See all [[training wear|/training-wear]] or read [[how to order|/how-to-order]].",
    ],
  },
  "uniform-set": {
    heading: "Custom uniform sets",
    paragraphs: [
      "A uniform set combines two or more garments in one design, most often a top with shorts or pants. Ordering them together keeps colors and trim consistent across the whole kit.",
      "Each piece in a set is cut to the size on your [[roster|/customization/team-roster-ordering]], so a player can take a different size top and bottom. Your [[crest|/customization/custom-team-logos]], [[names and numbers|/customization/custom-player-names-and-numbers]] and colors are applied throughout.",
      "Browse all [[team sets|/team-sets]] or read [[how to order|/how-to-order]].",
    ],
  },
  "tank-top": {
    heading: "Custom tank tops",
    paragraphs: [
      "Tank tops are sleeveless tops for warm weather, indoor training and racing. Racerback and compression-style cuts are common in the range, and they are often ordered in bulk for clubs and events.",
      "Each top is produced in your [[colors|/customization/custom-team-colors]] with your [[logo|/customization/custom-team-logos]] and optional [[names|/customization/custom-player-names-and-numbers]]. Sizes are taken per person from a size list, from 10 pieces per style.",
      "See [[sports singlets|/sports-singlets]] for sleeveless styles, or read [[how to order|/how-to-order]].",
    ],
  },
  "t-shirt": {
    heading: "Custom sports t-shirts",
    paragraphs: [
      "Sports t-shirts are worn for training, team events and club merchandise. Crew neck and half-zip styles are both common, and they are one of the easiest garments to order in large numbers.",
      "Each shirt is printed with your [[logo|/customization/custom-team-logos]], team name or event artwork, in your [[colors|/customization/custom-team-colors]]. Sizes are taken per person from a size list, from 10 pieces per style.",
      "See all [[sports t-shirts|/sports-t-shirts]] or read [[how to order|/how-to-order]].",
    ],
  },
  shorts: {
    heading: "Custom sports shorts",
    paragraphs: [
      "Sports shorts are cut for movement, with a leg length chosen by sport. They are usually ordered with a jersey as a set, but many teams add extra shorts for training.",
      "Shorts are produced in your [[team colors|/customization/custom-team-colors]] and can carry a number or small [[crest|/customization/custom-team-logos]]. Each pair is cut to the size on your [[roster|/customization/team-roster-ordering]], with mixed sizes allowed from 10 pieces per style.",
      "Browse all [[sports shorts|/sports-shorts]] or read [[how to order|/how-to-order]].",
    ],
  },
  pants: {
    heading: "Custom sports pants",
    paragraphs: [
      "Sports pants are worn for warm-ups, travel and cold-weather training. Long and knee-length versions are common, and clubs often order them with a matching jacket or jersey.",
      "Pants are produced in your [[team colors|/customization/custom-team-colors]] and can carry your [[crest|/customization/custom-team-logos]]. Each pair is cut to the size on your [[roster|/customization/team-roster-ordering]], from 10 pieces per style.",
      "Browse all [[sports pants|/sports-pants]] or read [[how to order|/how-to-order]].",
    ],
  },
  jacket: {
    heading: "Custom team jackets and hoodies",
    paragraphs: [
      "Jackets, hoodies and sweatshirts are made for the bench, travel and cold-weather warm-ups. Full-zip, half-zip and pullover styles are all common, and they are often where a club crest is placed largest.",
      "Each piece is produced in your [[team colors|/customization/custom-team-colors]] with your [[crest|/customization/custom-team-logos]] and optional [[names|/customization/custom-player-names-and-numbers]]. Sizes are taken per person from a [[roster|/customization/team-roster-ordering]], from 10 pieces per style.",
      "See [[team jackets|/team-jackets]] and [[hoodies|/hoodies-sweatshirts]], or read [[how to order|/how-to-order]].",
    ],
  },
  polo: {
    heading: "Custom team polos",
    paragraphs: [
      "Team polos are worn by coaches, staff and players on travel days, at club events and for presentations. The collar gives a smarter look than a t-shirt while staying comfortable.",
      "Each polo is produced in your [[team colors|/customization/custom-team-colors]] with your [[crest|/customization/custom-team-logos]] printed or embroidered on the chest. Sizes are taken per person from a size list, from 10 pieces per style.",
      "See all [[team polos|/team-polos]] or read [[how to order|/how-to-order]].",
    ],
  },
  socks: {
    heading: "Custom team socks",
    paragraphs: [
      "Team socks complete a kit and are usually ordered with the uniform so colors match. Ankle, crew and over-calf lengths are common, with over-calf the usual choice for sports that wear shin guards.",
      "Socks are produced in your [[team colors|/customization/custom-team-colors]], from 10 pieces per style. Add them to a team order so the whole squad matches; sizes are confirmed with your [[quotation|/inquiry]].",
      "Read [[how to order|/how-to-order]] for the full process.",
    ],
  },
  skirt: {
    heading: "Custom sports skirts and dresses",
    paragraphs: [
      "Skirts and dresses with leggings are common in racket sports, where they are worn for matches and training alike. They are usually ordered with a matching top so the whole outfit reads as one design.",
      "Each piece is produced in your [[team colors|/customization/custom-team-colors]] with your [[crest|/customization/custom-team-logos]]. Sizes are taken per player from a [[roster|/customization/team-roster-ordering]], from 10 pieces per style.",
      "Start an [[inquiry|/inquiry]] or read [[how to order|/how-to-order]].",
    ],
  },
  accessories: {
    heading: "Custom team accessories",
    paragraphs: [
      "Small items such as wristbands, shin guards and accessory sets are usually added to a uniform order rather than bought on their own, so everything arrives as one delivery.",
      "Where an item can be branded, your [[logo|/customization/custom-team-logos]] and colors are applied as for the rest of the kit. The minimum is 10 pieces per style; sizes and options are confirmed with your [[quotation|/inquiry]].",
      "Read [[how to order|/how-to-order]] for the full process.",
    ],
  },
  goalkeeper: {
    heading: "Custom goalkeeper kits",
    paragraphs: [
      "Goalkeeper jerseys, shorts and pants are produced in colors that stand apart from the outfield kit so the goalkeeper is easy to distinguish. Long-sleeve tops are a common choice for match days, and many clubs order the goalkeeper kit together with the rest of the squad.",
      "Each piece is produced in the colors you specify, with your [[crest|/customization/custom-team-logos]] and [[names and numbers|/customization/custom-player-names-and-numbers]]. Sizes are taken per player from a [[roster|/customization/team-roster-ordering]], from 10 pieces per style.",
      "Orders are produced from 15 days, with the schedule confirmed in your quotation, and you approve a digital mock-up before anything is made so the goalkeeper colors can be checked against the outfield kit.",
      "Start an [[inquiry|/inquiry]] or read [[how to order|/how-to-order]].",
    ],
  },
};

/** Resolve the best-matching guide: sport × garment first, garment alone second. */
export function getProductGuide(product: Product): ProductGuide {
  const family = familyOf(product);
  const sport = sportPages.some((s) => s.slug === product.sportSlug)
    ? product.sportSlug
    : null;
  const scope = sport ?? product.categorySlug;
  return GUIDES[`${scope}:${family}`] ?? GUIDES[family] ?? GUIDES.accessories;
}
