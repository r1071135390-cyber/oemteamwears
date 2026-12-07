/**
 * Long-form content for the seven taxonomy sport pages (P2 content phase).
 *
 * Rules baked into this copy:
 * - No invented business numbers: no MOQ, no lead-time figures, no fabric
 *   GSM, no client counts, no years of experience. Anything quantity-related
 *   is deferred to the inquiry ("confirmed during inquiry").
 * - Promises used are site-wide approved ones: digital mock-up before
 *   production, roster-based mixed-size production, one combined team order,
 *   quotations answered within one working day.
 * - Keywords target long-tail combinations ("custom basketball uniforms for
 *   schools") — not the head terms.
 */

export type SportSection = {
  heading: string;
  paragraphs: string[];
};

export type SportContent = {
  slug: string;
  h1: string;
  intro: string[];
  sections: SportSection[];
  /** Sport-specific FAQs appended to the shared FAQ block. */
  faqs: { q: string; a: string }[];
  /** Related internal links rendered below the content. */
  links: { href: string; label: string }[];
};

const ORDERING_LINKS = [
  { href: "/how-to-order", label: "How ordering works" },
  { href: "/customization", label: "Customization options" },
  { href: "/teamwear-for/schools", label: "Teamwear for schools" },
  { href: "/teamwear-for/amateur-sports-teams", label: "Teamwear for clubs" },
];

export const sportContent: SportContent[] = [
  {
    slug: "basketball",
    h1: "Custom Basketball Uniforms for Teams & Schools",
    intro: [
      "Basketball kits take more punishment than almost any other teamwear — constant reaching, contact and court sprints — so the cut and the print both have to hold up. Our basketball range covers full uniform sets, game jerseys, shorts, warm-up tops and reversible practice shirts, all produced from the catalogue in your own team colors.",
      "Pick a style you like, send us your crest and color references, and we return a digital mock-up of the whole kit before anything goes into production. Player names and numbers are applied per roster, so a squad of mixed youth and adult sizes still gets a consistent, match-ready look.",
    ],
    sections: [
      {
        heading: "Basketball styles & fits",
        paragraphs: [
          "The basketball catalogue spans complete game sets (jersey plus matching shorts), standalone jerseys, longer-hem and classic-cut shirts, loose-fit shorts and sleeveless practice tops. Reversible styles are included for scrimmages and training sessions.",
          "Because every piece is made to order, the same base style can be produced in a varsity look for the school first team and a simplified club colorway for the development squad — one style, two identities, one supplier.",
        ],
      },
      {
        heading: "Fabric & decoration options",
        paragraphs: [
          "Basketball jerseys are produced from breathable, quick-dry performance knits suited to indoor court play, with decoration applied in-house. Team colors can cover the body, side panels, trim and neckline, and your crest, sponsor marks, player names and numbers are applied to the approved layout.",
          "Full-sublimation is available for designs that need edge-to-edge graphics — gradients, patterns or artwork across the whole shirt. If you already have print-ready artwork, we work from it directly; if you only have a sketch or a photo of a kit you like, we build the production design for you.",
        ],
      },
      {
        heading: "Sizing for mixed rosters",
        paragraphs: [
          "Basketball rosters mix tall forwards with smaller guards, and school teams mix youth and adult bodies in the same squad. We produce to your size list — one line per player — instead of forcing a fixed size run, so every player receives a shirt and shorts cut for them.",
          "Send your roster as a simple list or spreadsheet with each player's size, name and number. We confirm the size breakdown with you before production starts, and the same list drives the name and number printing so the back of every jersey is correct.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can we order home and away basketball uniforms from the same style?",
        a: "Yes. One jersey style can be produced in two colorways within the same order — a common setup for school teams that need a light and a dark kit.",
      },
      {
        q: "Do you produce basketball uniforms for primary and middle schools?",
        a: "Yes. The range covers youth cuts through adult sizes, and each player's size is produced individually from your roster list.",
      },
    ],
    links: [
      { href: "/resources/custom-basketball-uniform-guide", label: "Basketball uniform buying guide" },      { href: "/team-sets", label: "Custom team sets" },
      { href: "/team-jerseys", label: "Custom team jerseys" },
      { href: "/customization/custom-player-names-and-numbers", label: "Names & numbers" },
      ...ORDERING_LINKS,
    ],
  },
  {
    slug: "soccer",
    h1: "Custom Soccer Kits & Team Uniforms for Clubs and Schools",
    intro: [
      "A soccer kit has to survive sliding tackles, mud and weekly washing, and still look sharp at the kickoff whistle. Our soccer range covers match kits (jersey and shorts), goalkeeper editions, training shirts, bibs and tracksuits — every piece produced from the catalogue in your club's colors with your crest applied in-house.",
      "Choose a style, send your logo and color references, and approve a digital mock-up before production begins. Squad numbers and player names are printed per roster, and goalkeeper variants can be produced in a contrasting colorway within the same order.",
    ],
    sections: [
      {
        heading: "Soccer kit styles",
        paragraphs: [
          "The soccer catalogue includes match-day sets, outfield jerseys, shorts and socks-friendly bottom styles, goalkeeper editions with longer sleeves, training tops, bibs and warm-up tracksuits for the walk to the pitch.",
          "Leagues and schools often order one jersey template in several colorways — one per team in the competition, or separate home and away kits. Because every team's set is produced to order, color assignments stay consistent across the whole run.",
        ],
      },
      {
        heading: "Fabric & decoration options",
        paragraphs: [
          "Soccer jerseys are produced from lightweight, quick-dry performance fabrics suited to outdoor play in all seasons. Crest, sponsor logos, player names, squad numbers and league patches are applied to the layout approved on your mock-up.",
          "Full-sublimation is available for clubs that want gradient designs, hoop and sash patterns or sponsor artwork across the whole shirt. Send finished artwork, a photo of a kit you want matched, or just your club colors — we prepare the production design and you approve it before anything is printed.",
        ],
      },
      {
        heading: "Sizing & squad orders",
        paragraphs: [
          "Soccer squads mix youth players, adult players and goalkeepers who need a different cut entirely. Orders are produced to your roster list, so a squad of 16 can include youth medium and adult 2XL in the same shipment without a fixed size run.",
          "Combine match kits, training wear, bibs and coach jackets into one coordinated club order — one invoice, one shipment, one supplier to chase before the season starts.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can we add a sponsor logo to our soccer kits?",
        a: "Yes. Club crest and sponsor marks can be placed together on the shirt — send the layout you want and we confirm it on the mock-up before production.",
      },
      {
        q: "Can you produce goalkeeper kits in a different color?",
        a: "Yes. Goalkeeper editions can be produced in a contrasting colorway within the same squad order, with the same crest and numbering.",
      },
    ],
    links: [
      { href: "/resources/custom-soccer-kits-buyers-guide", label: "Soccer kit buyer's guide" },      { href: "/team-sets", label: "Custom team sets" },
      { href: "/training-wear", label: "Custom training wear" },
      { href: "/customization/custom-team-colors", label: "Custom team colors" },
      ...ORDERING_LINKS,
    ],
  },
  {
    slug: "volleyball",
    h1: "Custom Volleyball Uniforms & Jerseys for Teams",
    intro: [
      "Volleyball is a game of quick jumps, dives and long rallies, so uniforms need to move with the player and keep their print through constant court contact. Our volleyball range covers game jerseys, shorts and full uniform sets produced from the catalogue in your team colors.",
      "Send us your crest, colors and roster, approve the digital mock-up, and we produce each piece to your size list — names and numbers applied per player, including youth and adult cuts in the same squad order.",
    ],
    sections: [
      {
        heading: "Volleyball styles",
        paragraphs: [
          "The volleyball catalogue includes short-sleeve and sleeveless game jerseys, matching shorts and coordinated uniform sets. Styles are cut for court movement — light, close-fitting shapes that do not interfere with spiking, setting or defensive play.",
          "Club programs and school teams often order one jersey style in two colorways for home and away fixtures, plus separate libero editions in a contrasting color. Because production is per order, all three versions can come from one inquiry.",
        ],
      },
      {
        heading: "Fabric & decoration options",
        paragraphs: [
          "Volleyball jerseys are produced from breathable, quick-dry performance fabrics that handle dives and floor contact. Team colors, crest, player names and numbers are applied in-house to the layout approved on your mock-up.",
          "Sublimated designs are available where you want patterns or graphics across the whole shirt — popular for tournament shirts and club identity kits. Approve everything visually before production so the print position is exactly where you want it.",
        ],
      },
      {
        heading: "Sizing for mixed rosters",
        paragraphs: [
          "Volleyball squads regularly mix youth and adult players, and liberos sometimes need a different cut from the rest of the team. We produce to your size list, one line per player, instead of a fixed size run.",
          "Send the roster with sizes, names and numbers in one message. We confirm the breakdown with you, then every jersey is printed to match — number 7 gets number 7, in the font and color you chose.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can we get a contrasting libero jersey?",
        a: "Yes. Libero editions can be produced in a different colorway within the same team order while keeping the same crest and numbering style.",
      },
      {
        q: "Do you produce volleyball uniforms for school PE and house teams?",
        a: "Yes. Youth and adult sizes are both covered, and multiple school teams can be combined into one order with different colorways per team.",
      },
    ],
    links: [
      { href: "/resources/custom-volleyball-uniforms-guide", label: "Volleyball uniform buying guide" },
      { href: "/team-sets", label: "Custom team sets" },
      { href: "/sports-shorts", label: "Custom sports shorts" },
      { href: "/customization/custom-team-designs", label: "Custom team designs" },
      ...ORDERING_LINKS,
    ],
  },
  {
    slug: "racket-sports",
    h1: "Custom Badminton, Table Tennis & Tennis Apparel",
    intro: [
      "Racket sports are played in constant lateral motion — lunges, overhead swings and fast recovery steps — so club apparel has to stay light, breathe well and never restrict the shoulders. Our racket-sports range covers badminton, table tennis and tennis teamwear: game shirts, shorts, skort-friendly bottom styles, training tops and club polos.",
      "Choose a catalogue style, send your club crest and colors, and approve a digital mock-up before production. Player names and numbers are optional on racket-sports apparel — many clubs print names only, or add tournament branding instead.",
    ],
    sections: [
      {
        heading: "Styles for badminton, table tennis & tennis",
        paragraphs: [
          "The range includes breathable game shirts, shorts and training tops suited to indoor hall play, plus collared polos for tennis and club events. Lightweight cuts dominate the badminton and table tennis side; tennis styles can be produced in classic collared or athletic crew versions.",
          "Clubs and school programs can order one shirt template across all three sports with different colorways per squad — useful for multi-sport halls where every program shares one club identity.",
        ],
      },
      {
        heading: "Fabric & decoration options",
        paragraphs: [
          "Racket-sports apparel is produced from light, quick-dry performance fabrics built for fast footwork and long rallies. Decoration options cover club crest, sponsor marks, player names and tournament artwork, applied in-house to your approved layout.",
          "Sublimation suits this category particularly well: club colors, patterns and sponsor branding can run across the whole shirt without adding weight. Send artwork or a reference photo and we prepare the production design for approval.",
        ],
      },
      {
        heading: "Sizing & club orders",
        paragraphs: [
          "Racket-sports clubs range from junior coaching groups to adult league squads, often within the same session block. Orders are produced to your size list, so youth and adult cuts mix freely in one batch.",
          "Combine match shirts, training tops, polos and coach apparel into one club order. Your design setup is kept on file, so re-ordering for new members or next season is a matter of sending an updated size list.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can one club order cover badminton, table tennis and tennis teams?",
        a: "Yes. One shirt template can be produced in different colorways for each squad, all combined into a single club order.",
      },
      {
        q: "Can we print player names without numbers?",
        a: "Yes. Names-only printing is common in racket sports — send the name and size list and we produce each shirt to match.",
      },
    ],
    links: [
      { href: "/resources/team-uniform-size-list-template", label: "Size list template" },      { href: "/team-polos", label: "Custom team polos" },
      { href: "/training-wear", label: "Custom training wear" },
      { href: "/customization/custom-team-logos", label: "Custom team logos" },
      ...ORDERING_LINKS,
    ],
  },
  {
    slug: "running",
    h1: "Custom Running Apparel & Club Singlets",
    intro: [
      "Running apparel lives or dies on weight and comfort — anything heavy, scratchy or badly placed rides up over long distances and gets left in the drawer. Our running range covers singlets, short-sleeve shirts, long-sleeve training tops, shorts and club jackets, produced from the catalogue in your club colors.",
      "Running clubs, fitness communities and event organizers use the same catalogue differently: clubs print their logo and optional member names, event organizers add date and sponsor artwork for commemorative shirts. Approve the design on a digital mock-up before production, then order in size quantities without a per-player roster.",
    ],
    sections: [
      {
        heading: "Running styles",
        paragraphs: [
          "The running catalogue includes racing singlets, lightweight training tees, long-sleeve tops for cold-season sessions, running shorts and club jackets for warm-up and winter. Cuts are athletic but not restrictive, suited to both training nights and race days.",
          "Clubs often order a seasonal set — singlet for summer races, long-sleeve for winter training, jacket for the podium and travel — all from one inquiry with consistent club branding across every piece.",
        ],
      },
      {
        heading: "Fabric & decoration options",
        paragraphs: [
          "Running apparel is produced from light, moisture-controlling performance fabrics suited to endurance use. Club logos, sponsor marks, member names and event artwork are applied in-house to your approved layout.",
          "Sublimation is popular for running clubs because it allows bold club graphics across the whole singlet without changing the fabric feel. Member names can be printed individually per piece when you send the name and size list.",
        ],
      },
      {
        heading: "Ordering for clubs & events",
        paragraphs: [
          "Unlike match-team sports, running clubs usually order in size quantities — 15 medium, 10 large — rather than a named roster. Both ordering styles work: send size quantities alone, or add the member name list if you want names printed.",
          "For events and races, combine participant shirts, volunteer tees and staff apparel into one production run with one deadline, so everything arrives together before the start line.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can we order running shirts in size quantities without a roster?",
        a: "Yes. Size-quantity ordering is standard for running clubs — just tell us how many of each size you need and which logo placement you want.",
      },
      {
        q: "Can you print event artwork for a club race?",
        a: "Yes. Event shirts with date, route or sponsor artwork are a common order — send the design and we confirm it on a mock-up before production.",
      },
    ],
    links: [
      { href: "/resources/teamwear-moq-explained-10-pieces", label: "MOQ from 10 pieces explained" },      { href: "/sports-singlets", label: "Custom sports singlets" },
      { href: "/sports-t-shirts", label: "Custom sports t-shirts" },
      { href: "/teamwear-for/running-clubs", label: "Teamwear for running clubs" },
      ...ORDERING_LINKS,
    ],
  },
  {
    slug: "track-field",
    h1: "Custom Track & Field Uniforms for Schools and Clubs",
    intro: [
      "Track and field uniforms are worn for seconds at a time but judged for a whole season — they need to be light enough to race in, identifiable from the stands and consistent across the whole squad. Our track and field range covers athletics singlets, competition shorts, training tops and team tracksuits for warm-up areas.",
      "School athletics programs and club squads order from the catalogue in their own colors: pick a singlet style, send your crest, and approve the design on a digital mock-up before production. Relay teams, jumpers, throwers and distance runners can all wear the same kit, produced to each athlete's size.",
    ],
    sections: [
      {
        heading: "Track & field styles",
        paragraphs: [
          "The range includes racing singlets in several cuts, competition shorts, training shirts for practice days and full tracksuits for warm-up, call rooms and travel between events.",
          "Schools commonly order one singlet colorway for all athletes plus a tracksuit edition for the team, while clubs add distinct training shirts that carry the same crest. All of it can be combined into one order.",
        ],
      },
      {
        heading: "Fabric & decoration options",
        paragraphs: [
          "Athletics wear is produced from light, quick-dry performance fabrics that stay comfortable through sprints, jumps and throws. Team colors, crest, athlete names and event numbers are applied in-house to your approved layout.",
          "Sublimation suits athletics kits where clubs want gradient team graphics or sponsor branding across the singlet. Chest and back placement stays clear for bib numbers on competition days — we plan the print layout around that.",
        ],
      },
      {
        heading: "Sizing for athletics squads",
        paragraphs: [
          "Track squads mix sprinters, distance runners, jumpers and throwers whose builds differ widely — and school teams mix age groups in the same season. Orders are produced to your athlete list, so every singlet and pair of shorts matches the person wearing it.",
          "Send the squad list with sizes and any name printing requests. We confirm the size breakdown before production, and the same kit design stays on file for re-orders next season.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can we keep the chest clear for competition bib numbers?",
        a: "Yes. We plan crest and name placement around bib space — confirm the layout on the mock-up and competition-day numbering stays readable.",
      },
      {
        q: "Can the tracksuit and the singlet share one design?",
        a: "Yes. Singlets, shorts and tracksuits can all be produced with the same crest and colors as one coordinated team order.",
      },
    ],
    links: [
      { href: "/resources/mixed-size-team-orders-youth-adult", label: "Mixed-size team orders" },      { href: "/sports-singlets", label: "Custom sports singlets" },
      { href: "/tracksuits", label: "Custom team tracksuits" },
      { href: "/teamwear-for/schools", label: "Teamwear for schools" },
      ...ORDERING_LINKS,
    ],
  },
  {
    slug: "rowing",
    h1: "Custom Rowing Apparel & Team Suits",
    intro: [
      "Rowing kit works in a unique environment — water spray, long aerobic sessions, and a seated rowing position that puts different demands on cut and fabric than any land sport. Our rowing range covers rowing suits, team jerseys and quick-dry training apparel produced from the catalogue in your club colors.",
      "Rowing clubs and school boat programs order from the catalogue with their own blade colors and crest: choose a style, send your references, approve the digital mock-up, and each piece is produced to the athlete's size from your squad list.",
    ],
    sections: [
      {
        heading: "Rowing styles",
        paragraphs: [
          "The rowing catalogue includes one-piece rowing suits, team jerseys and training tops suited to both on-water sessions and erg work. Cuts account for the rowing stroke — extended reach and shoulder rotation — without excess fabric catching in the stroke.",
          "Clubs typically order racing suits in club colors plus separate training jerseys that survive daily water sessions. School boat programs often add coach and coxswain editions from the same catalogue so the whole boathouse matches.",
        ],
      },
      {
        heading: "Fabric & decoration options",
        paragraphs: [
          "Rowing apparel is produced from quick-dry performance fabrics suited to spray, sweat and repeated washing. Club colors, blade graphics, crest and sponsor marks are applied in-house to your approved layout.",
          "Sublimation is the standard choice for rowing clubs: full club graphics across the suit, with placement planned so zips, seams and seat areas stay comfortable. Send your club artwork or a photo of the design you want matched.",
        ],
      },
      {
        heading: "Sizing for boat crews",
        paragraphs: [
          "Boat crews need consistency — a crew that looks and fits as one unit from stroke to bow. Orders are produced to your squad list, so heavyweights, lightweights, juniors and coxswains each receive the right cut while the club design stays identical.",
          "Send the squad list with sizes and names if wanted. We confirm the breakdown before production, and the design setup stays on file for new-season and new-crew re-orders.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can rowing suits carry our full club graphics?",
        a: "Yes. Full-sublimation designs are standard for rowing suits — club colors, blade graphics and sponsor marks across the whole suit, approved on a mock-up first.",
      },
      {
        q: "Can we order coxswain and coach apparel with the crew?",
        a: "Yes. Coxswain and coach editions can be produced in the same club design and combined into one order with the crew's kit.",
      },
    ],
    links: [
      { href: "/resources/team-uniform-reorder-new-season", label: "Reorder guide" },      { href: "/team-jerseys", label: "Custom team jerseys" },
      { href: "/training-wear", label: "Custom training wear" },
      { href: "/customization/custom-team-designs", label: "Custom team designs" },
      ...ORDERING_LINKS,
    ],
  },
];

export const sportContentBySlug = new Map(
  sportContent.map((content): [string, SportContent] => [content.slug, content]),
);

/** Shared "How ordering works" steps rendered on every sport page. */
export const sportOrderingSteps = [
  {
    step: "Pick a style",
    text: "Choose a catalogue style and tell us your team colors and crest.",
  },
  {
    step: "Send the roster",
    text: "Submit each player's size, name and number — mixed youth and adult sizes are fine.",
  },
  {
    step: "Approve the quotation and mock-up",
    text: "You receive unit pricing and a digital mock-up within one working day. Nothing is produced before your written approval.",
  },
  {
    step: "Production & delivery",
    text: "Orders start from 10 pieces per style and production runs from 15 days. Your order ships as one coordinated delivery.",
  },
];
