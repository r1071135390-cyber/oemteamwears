/**
 * Sport x product-type landing pages (/basketball/team-jerseys, ...).
 *
 * Same content rules as sport-content.ts and type-content.ts: no invented
 * MOQ / lead-time / fabric / certification claims. Only the site-wide
 * approved promises are used (10 pieces per style, from 15 days, quote and
 * mock-up within one working day, design kept on file).
 *
 * Only combinations with enough Confirmed styles get a page — see
 * comboContent below. A page with zero products renders noindex.
 */
export type ComboContent = {
  sportSlug: string;
  typeSlug: string;
  /** Short label used in breadcrumbs and cross-links, e.g. "Basketball Jerseys". */
  name: string;
  title: string;
  h1: string;
  description: string;
  intro: string[];
  sections: { heading: string; paragraphs: string[] }[];
  /** Combo-specific FAQs shown after the shared ordering FAQ. */
  faqs: { q: string; a: string }[];
  links: { href: string; label: string }[];
};

export const comboContent: ComboContent[] = [
  {
    sportSlug: "basketball",
    typeSlug: "team-jerseys",
    name: "Basketball Jerseys",
    title: "Custom Basketball Jerseys with Names & Numbers",
    h1: "Custom Basketball Jerseys with Your Logo, Names & Numbers",
    description:
      "Custom basketball jerseys in your team colors with crest, names and numbers. Sleeveless game shirts produced per roster from 10 pieces — mock-up first.",
    intro: [
      "The basketball jersey is the most visible piece of your club's identity — sleeveless, bold and printed edge to edge with your colors. This range gathers every basketball jersey in our catalogue in one place, from classic solid-color shirts to full-graphic designs, so you can compare cuts and pick a base for your own kit.",
      "Choose a style, send your crest, colors and roster, and approve a digital mock-up before we produce a single shirt. Each jersey is made to the size on your list, so guards and centers, youth and adult players, all get the same look in pieces that fit.",
    ],
    sections: [
      {
        heading: "Choosing a basketball jersey style",
        paragraphs: [
          "Start with the neckline and cut: round-neck and V-neck shirts, tighter athletic fits and looser traditional fits are all in the range. If the design you like is close but not exact — different side panels, a contrasting trim, a simpler back — tell us and we adapt it as part of the mock-up.",
          "Then think about how many versions you need. Many clubs order a light and a dark version of the same jersey for home and away, and schools often add a practice colorway for PE. All versions can be produced in one order from the same approved design.",
        ],
      },
      {
        heading: "Adding names, numbers and logos",
        paragraphs: [
          "Player names and numbers are printed per roster. Send one line per player with name, number and size and we confirm the breakdown before production. Front numbers, leg numbers on matching shorts and sponsor marks on the back can all be included.",
          "Crest and sponsor artwork can be sent as print-ready files, photos of an existing shirt or rough sketches — we tidy them up and show you the result on the mock-up before anything is made.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can we order basketball jerseys without shorts?",
        a: "Yes. Jerseys can be ordered on their own, or with matching shorts as a full uniform set. Mix both in one order if some players only need a top.",
      },
      {
        q: "Is there a minimum number of basketball jerseys?",
        a: "Orders start from 10 pieces per style. Each piece can be a different size, so a small squad can mix youth and adult sizes to reach the minimum.",
      },
      {
        q: "Can we see the jersey design before production?",
        a: "Yes. You receive a digital mock-up showing your colors, crest, names and numbers, and nothing goes into production before you approve it in writing.",
      },
    ],
    links: [
      { href: "/resources/custom-basketball-uniform-guide", label: "Basketball uniform guide" },
      { href: "/resources/sponsor-logos-artwork-rules", label: "Artwork rules for logos" },
      { href: "/customization/custom-player-names-and-numbers", label: "Names & numbers" },
    ],
  },
  {
    sportSlug: "basketball",
    typeSlug: "team-sets",
    name: "Basketball Uniform Sets",
    title: "Custom Basketball Uniform Sets: Jersey & Shorts",
    h1: "Custom Basketball Uniform Sets — Jersey and Shorts",
    description:
      "Custom basketball uniform sets — matching jersey and shorts in your colors with crest, names and numbers. Produced per roster from 10 sets, mock-up first.",
    intro: [
      "A basketball uniform set pairs a sleeveless jersey with its matching shorts, produced as one coordinated kit in your colors. Ordering the set saves you matching shorts to a shirt afterwards and keeps the whole squad in identical trim from collar to hem.",
      "Pick a set from the catalogue, send your crest, colors and roster, and we return a mock-up of the complete kit for approval. Shorts and jerseys are sized per player, so a player can take a different size top and bottom in the same set.",
    ],
    sections: [
      {
        heading: "What a basketball set includes",
        paragraphs: [
          "Each set contains one jersey and one pair of shorts from the same style and colorway. Numbers can be placed on the chest and back of the shirt and on the leg of the shorts, with the crest on the chest and an optional sponsor mark.",
          "Sets can be ordered as home, away and practice colorways of the same design, and coach or staff versions can be added from the same range so the whole bench matches.",
        ],
      },
      {
        heading: "Ordering sets for a squad",
        paragraphs: [
          "Send one line per player with jersey size, shorts size, name and number. We count the size breakdown from your list and confirm it before production — there are no fixed size runs, so a squad of tall forwards and smaller guards is no problem.",
          "Sets, warm-up tops, training shirts and jackets for the same team can be combined into one order with one invoice and one delivery. The approved design stays on file for re-orders and mid-season additions.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can a player have a different size jersey and shorts?",
        a: "Yes. Jersey and shorts are sized separately on the roster, so each player can take the combination that fits.",
      },
      {
        q: "Can we order extra shorts or jerseys later?",
        a: "Yes. Your set design is kept on file, so spare shorts, jerseys or sets for new players can be re-ordered later without redoing the artwork.",
      },
      {
        q: "Do basketball sets come with numbers on the shorts?",
        a: "Optional. Leg numbers are common for basketball — tell us the placement you want and we show it on the mock-up.",
      },
    ],
    links: [
      { href: "/resources/worked-example-20-player-team-order", label: "Worked example: a 20-player order" },
      { href: "/resources/mixed-size-team-orders-youth-adult", label: "Mixed-size team orders" },
      { href: "/customization/team-roster-ordering", label: "Roster ordering" },
    ],
  },
  {
    sportSlug: "basketball",
    typeSlug: "sports-singlets",
    name: "Basketball Tank Tops",
    title: "Custom Basketball Tank Tops & Singlets",
    h1: "Custom Basketball Tank Tops & Singlets",
    description:
      "Custom basketball tank tops and singlets — top-only sleeveless shirts in your colors with logo, names and numbers. From 10 pieces, sized per player.",
    intro: [
      "These are basketball tops only: sleeveless singlets and tank tops sold without shorts, for clubs that already have bottoms or want to mix and match. The range includes slim-fit American-style shirts and retro-inspired tank tops, all produced to order in your colors.",
      "Send your crest, colors and roster and approve a mock-up before production. Each top is made to the size on your list, so a mixed squad gets one consistent look without ordering shorts nobody needs.",
    ],
    sections: [
      {
        heading: "When to order a top on its own",
        paragraphs: [
          "A tank top is the sleeveless upper half of a basketball kit. Ordering it alone suits teams replacing worn shirts, adding a practice top in a second colorway, or pairing a new top with shorts from a previous order.",
          "Fit matters on a sleeveless shirt: the armholes and shoulder cut decide how it moves on court. Tell us whether you prefer a slim modern fit or a looser traditional cut and we match the style on your mock-up.",
        ],
      },
      {
        heading: "Pairing with shorts",
        paragraphs: [
          "Any basketball shorts from the catalogue can be produced in the same colors and trim as your tank top, so a split order still looks like one uniform. Send a photo of existing shorts if you want new tops to match them.",
          "Numbers on the chest and back and an optional sponsor mark on the back are standard; tell us the placement and we show it on the mock-up.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can we order singlets without shorts?",
        a: "Yes. Every style here is a top-only order. Add matching shorts from the catalogue if you later want a complete uniform.",
      },
      {
        q: "Are these slim fit or loose fit?",
        a: "Both are available. The range includes slim-fit and classic loose-cut tank tops — tell us your preference and we confirm the cut on the mock-up.",
      },
      {
        q: "Can new tops match shorts from an older order?",
        a: "Yes. Send a photo of the shorts or your previous style reference and we produce the tops in the same colors and trim.",
      },
    ],
    links: [
      { href: "/resources/custom-basketball-uniform-guide", label: "Basketball uniform guide" },
      { href: "/basketball/sports-shorts", label: "Basketball shorts" },
      { href: "/customization/custom-player-names-and-numbers", label: "Names & numbers" },
    ],
  },
  {
    sportSlug: "basketball",
    typeSlug: "training-wear",
    name: "Basketball Training Wear",
    title: "Custom Basketball Practice Jerseys & Training Wear",
    h1: "Custom Basketball Training Jerseys & Practice Wear",
    description:
      "Custom basketball training jerseys and practice tops for scrimmages, drills and off-season sessions — your colors and logo, sized per player, from 10 pieces.",
    intro: [
      "Training kit takes the most wear in a basketball program: scrimmages, drills, camps and pre-season runs, week after week. This range gathers the basketball training jerseys in our catalogue — practice tops produced to order in your colors.",
      "Add your club logo and optional numbers, approve a mock-up, and order in size quantities or by roster. Many academies run one training top across every age group and keep the game jersey for match days.",
    ],
    sections: [
      {
        heading: "Training tops for programs and academies",
        paragraphs: [
          "A training jersey gives every squad the same identity without wearing out the game kit. Academies commonly order one design in bulk, with a different colorway per age group so coaches can split teams in seconds.",
          "Because training tops are made to order, youth and adult sizes can be mixed in one order — useful for school programs where a single PE class spans several grades.",
        ],
      },
      {
        heading: "Ordering in size quantities",
        paragraphs: [
          "You don't need a name-by-name roster for training wear. Send the number of pieces per size and we produce to that list; add player names later if you want individual pieces identified.",
          "Training tops can ship with match kits, shorts and jackets as one combined order with one invoice, and the design stays on file for re-orders each season.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can training jerseys be ordered without a roster?",
        a: "Yes. Size-quantity ordering is standard for training wear — tell us how many of each size you need.",
      },
      {
        q: "Can each age group get a different color?",
        a: "Yes. One training design can be produced in several colorways within the same order, one per age group or squad.",
      },
      {
        q: "Can we add names to training tops?",
        a: "Yes. Names and numbers can be added per piece when you send a name and size list.",
      },
    ],
    links: [
      { href: "/resources/team-training-wear-guide", label: "How to choose training wear" },
      { href: "/teamwear-for/sports-academies", label: "Teamwear for academies" },
      { href: "/customization/custom-team-colors", label: "Custom team colors" },
    ],
  },
  {
    sportSlug: "basketball",
    typeSlug: "sports-shorts",
    name: "Basketball Shorts",
    title: "Custom Basketball Shorts in Your Team Colors",
    h1: "Custom Basketball Shorts in Your Team Colors",
    description:
      "Custom basketball shorts to pair with any jersey — your colors, trim, crest and optional leg numbers. Sized per player from 10 pieces, mock-up first.",
    intro: [
      "Basketball shorts are cut longer and looser than shorts for any other sport, and they carry a lot of the kit's look: side panels, contrast trim and the leg number. This range covers basketball shorts produced to order in your colors, ready to pair with any jersey.",
      "Order shorts on their own to replace worn-out pairs, or with matching jerseys as a complete uniform. Each pair is produced to the size on your roster, so players who need a different size top and bottom are covered.",
    ],
    sections: [
      {
        heading: "Matching shorts to a jersey",
        paragraphs: [
          "Send the jersey style you're pairing with — from our catalogue or a photo of your existing shirt — and we produce the shorts in the same colors and trim. Waistbands, linings and pockets vary by style; we confirm the details on the mock-up.",
          "Leg numbers are common on basketball shorts and help referees and scorers on court. Tell us the number placement and font and we match it to the jersey.",
        ],
      },
      {
        heading: "Ordering shorts for the squad",
        paragraphs: [
          "Shorts follow the same roster as the jerseys: one line per player with shorts size and number. If some players only need bottoms, order shorts alone from 10 pieces per style.",
          "Your shorts design is kept on file, so mid-season replacements and new-player additions are straightforward re-orders.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can we order shorts without jerseys?",
        a: "Yes. Shorts can be ordered on their own from 10 pieces per style, in size quantities or per roster.",
      },
      {
        q: "Can you match shorts to a jersey from another supplier?",
        a: "Yes. Send a clear photo of the jersey and we produce shorts in matching colors and trim, confirmed on a mock-up.",
      },
      {
        q: "Can numbers go on the shorts?",
        a: "Yes. Player numbers on the leg are standard for basketball — placement is shown on your mock-up.",
      },
    ],
    links: [
      { href: "/basketball/team-jerseys", label: "Basketball jerseys" },
      { href: "/resources/team-uniform-size-list-template", label: "Size list template" },
      { href: "/customization/custom-player-names-and-numbers", label: "Names & numbers" },
    ],
  },
  {
    sportSlug: "soccer",
    typeSlug: "team-jerseys",
    name: "Soccer Jerseys",
    title: "Custom Soccer Jerseys with Club Crest & Numbers",
    h1: "Custom Soccer Jerseys with Your Crest, Names & Numbers",
    description:
      "Custom soccer jerseys for clubs and schools — short and long-sleeve match shirts in your colors with crest, sponsor logos, names and numbers. From 10 pieces.",
    intro: [
      "The soccer jersey is the shirt your club is recognized in every weekend. Here you'll find every soccer jersey in our catalogue in one listing: short-sleeve match shirts, long-sleeve versions for winter leagues and goalkeeper cuts, all made to order in your club colors.",
      "Pick a base style, send your crest, colors and roster, and approve a mock-up before production. Names, squad numbers and sponsor logos are applied per shirt so every player's jersey is correct.",
    ],
    sections: [
      {
        heading: "Soccer jersey styles",
        paragraphs: [
          "Short-sleeve shirts cover most of the season; long-sleeve versions suit cold-weather leagues and evening training. Goalkeeper jerseys can be produced in a contrasting colorway within the same order so keepers stand out from both teams.",
          "Patterns like hoops, sashes, gradients and halves can run across the whole shirt. Send a reference kit or just your club colors and we prepare the design for approval.",
        ],
      },
      {
        heading: "Crests, sponsors and numbering",
        paragraphs: [
          "Club crest, sponsor logos, player names and squad numbers are placed to the layout you approve. League patches and commemorative marks can be added if your competition requires them.",
          "Send artwork in any common format — even a photo of a printed shirt works as a starting point. We tidy it up and show you the result on the mock-up.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can we order soccer jerseys without shorts?",
        a: "Yes. Jerseys can be ordered as shirts only, or with matching shorts as a full kit in one order.",
      },
      {
        q: "Can goalkeepers get a different jersey?",
        a: "Yes. Goalkeeper jerseys can be produced in a contrasting colorway within the same order, with the same crest and numbering.",
      },
      {
        q: "Do you make long-sleeve soccer jerseys?",
        a: "Yes. Long-sleeve versions are available for winter leagues and evening sessions — ask for them in your inquiry.",
      },
    ],
    links: [
      { href: "/resources/custom-soccer-kits-buyers-guide", label: "Soccer kit buyer's guide" },
      { href: "/resources/sponsor-logos-artwork-rules", label: "Artwork rules for logos" },
      { href: "/customization/custom-team-logos", label: "Custom team logos" },
    ],
  },
  {
    sportSlug: "soccer",
    typeSlug: "training-wear",
    name: "Soccer Training Wear",
    title: "Custom Soccer Training Jerseys & Practice Shirts",
    h1: "Custom Soccer Training Jerseys & Practice Shirts",
    description:
      "Custom soccer training jerseys and practice shirts for sessions, camps and pre-season — your club logo and colors, from 10 pieces, by size tally or roster.",
    intro: [
      "Soccer training wear has to survive slides, mud and a weekly wash while keeping the whole squad identifiable on the pitch. This range gathers the soccer training jerseys in our catalogue — practice shirts produced to order in your club colors.",
      "Add your club logo and optional numbering, approve a mock-up, then order in size quantities for open sessions or by roster for a fixed squad. Training shirts can ship with your match kits in one combined order.",
    ],
    sections: [
      {
        heading: "Training shirts for clubs and academies",
        paragraphs: [
          "One training design across all age groups keeps an academy looking organized. Many clubs assign a colorway per age group or per squad so coaches can set up small-sided games without bibs.",
          "Styles range from plain practice shirts to more detailed training tops — check each product page for the cut and features, and ask us to adapt any of them for your club.",
        ],
      },
      {
        heading: "Bulk ordering for sessions",
        paragraphs: [
          "Training wear is usually ordered in size quantities rather than by named roster. Tell us how many of each size you need; player names can be added if you want each shirt identified.",
          "Because each piece is made to order, you can combine youth and adult sizes freely and re-order the same design each term — the setup stays on file.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can training jerseys be ordered in bulk without a roster?",
        a: "Yes. Send the quantities per size and we produce to that list — roster ordering is optional for training wear.",
      },
      {
        q: "Can the training shirt be used for matches?",
        a: "That's your choice. Many clubs keep a separate match kit, but a training jersey with crest and numbers can be used for any fixture.",
      },
      {
        q: "Can we add the club logo and a sponsor?",
        a: "Yes. Logo and sponsor placement are confirmed on your mock-up before production.",
      },
    ],
    links: [
      { href: "/resources/team-training-wear-guide", label: "How to choose training wear" },
      { href: "/teamwear-for/sports-academies", label: "Teamwear for academies" },
      { href: "/customization/custom-team-logos", label: "Custom team logos" },
    ],
  },
  {
    sportSlug: "racket-sports",
    typeSlug: "team-jerseys",
    name: "Racket Sports Shirts",
    title: "Custom Badminton, Table Tennis & Tennis Shirts",
    h1: "Custom Badminton, Table Tennis & Tennis Shirts",
    description:
      "Custom shirts for badminton, table tennis and tennis clubs and school programs — tops and dresses in your colors with crest and names. From 10 pieces.",
    intro: [
      "Racket-sport shirts work hard: constant lunges, overhead swings and long indoor rallies. This range gathers the badminton, table tennis and tennis tops in our catalogue — short-sleeve shirts and women's dresses — produced to order in your club colors.",
      "Choose a style, send your club crest and colors, and approve a mock-up before production. Names and numbers are optional — many racket clubs print names only or keep the shirt clean.",
    ],
    sections: [
      {
        heading: "Shirts for badminton, table tennis and tennis",
        paragraphs: [
          "Lightweight short-sleeve shirts suit fast footwork in the hall; collared styles work for tennis and club socials. Junior coaching groups and adult league squads can share one design in different colorways.",
          "Women's dresses and tops are available in the same range, so a mixed club can order one identity for every member from a single inquiry.",
        ],
      },
      {
        heading: "What to send with your inquiry",
        paragraphs: [
          "Club crest, colors and a size list are enough to get started. Artwork can be a file, a photo of an existing shirt or a sketch — we prepare the production design and send it back for approval.",
          "Youth and adult sizes can be mixed in one order, and the design setup stays on file so new members next season are a simple re-order.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can one order cover badminton, table tennis and tennis teams?",
        a: "Yes. One shirt design can be produced in different colorways for each squad and combined into a single club order.",
      },
      {
        q: "Do you offer women's styles?",
        a: "Yes. The range includes tops for women and women's dresses alongside men's and children's cuts.",
      },
      {
        q: "Can we print names without numbers?",
        a: "Yes. Names-only printing is common in racket sports — send the name and size list and we produce each shirt to match.",
      },
    ],
    links: [
      { href: "/resources/team-uniform-size-list-template", label: "Size list template" },
      { href: "/team-polos", label: "Custom team polos" },
      { href: "/customization/custom-team-logos", label: "Custom team logos" },
    ],
  },
  {
    sportSlug: "racket-sports",
    typeSlug: "sports-pants",
    name: "Racket Sports Pants",
    title: "Custom Badminton, Table Tennis & Tennis Pants",
    h1: "Custom Badminton, Table Tennis & Tennis Pants",
    description:
      "Custom sports pants for badminton, table tennis and tennis — warm-up and training bottoms in your club colors with crest and optional names. From 10 pieces.",
    intro: [
      "Racket-sport pants are the warm-up and travel half of a club kit: worn before matches, between sessions at cold halls and on the way home. This range covers the badminton, table tennis and tennis pants in our catalogue, produced to order in your club colors.",
      "Add your club crest and optional player names, approve a mock-up, and order pants alone or with matching shirts as a complete club kit. Each pair is produced to the size on your list.",
    ],
    sections: [
      {
        heading: "Pants for play and warm-up",
        paragraphs: [
          "Woven stretch pants are built for movement — lunges, recoveries and footwork drills — while straighter cuts suit warm-up courtside and travel. Check each style's product page for the cut and features.",
          "Club colors can cover the body and side panels, with the crest on the thigh. Player names on the leg are optional.",
        ],
      },
      {
        heading: "Pairing pants with shirts",
        paragraphs: [
          "Several pant styles here are designed to match specific shirts in the range. Send the shirt style you've chosen and we produce the pants in the same colors and trim.",
          "Pants and shirts for the same squad can be combined in one order with one invoice, and the design is kept on file for new members and re-orders.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can pants be ordered on their own?",
        a: "Yes. Pants can be ordered from 10 pieces per style, in size quantities or per roster.",
      },
      {
        q: "Can pants match an existing shirt?",
        a: "Yes. Send the shirt style or a photo and we produce pants in the same colors and trim, confirmed on a mock-up.",
      },
      {
        q: "Are they suitable for movement on court?",
        a: "The range includes woven stretch pants designed for play and straighter warm-up cuts — tell us how you'll use them and we recommend a style.",
      },
    ],
    links: [
      { href: "/racket-sports/team-jerseys", label: "Racket sports shirts" },
      { href: "/resources/teamwear-lead-times-season-deadline", label: "Lead times & season deadlines" },
      { href: "/customization/custom-team-logos", label: "Custom team logos" },
    ],
  },
  {
    sportSlug: "rowing",
    typeSlug: "team-sets",
    name: "Rowing Uniform Sets",
    title: "Custom Rowing Uniform Sets for Clubs & Schools",
    h1: "Custom Rowing Uniform Sets for Clubs & School Crews",
    description:
      "Custom rowing uniform sets for clubs and school boat programs — short-sleeve and tank-top training sets in your club colors and crest. From 10 pieces.",
    intro: [
      "Rowing kit has to work through water spray, long aerobic sessions and a seated stroke that demands free shoulder movement. This range gathers the rowing uniform sets in our catalogue — short-sleeve and tank-top training sets in club colors, several available as a top on its own.",
      "Send your club crest, blade colors and squad list, approve a mock-up, and each piece is produced to the athlete's size. Crews, coxswains and coaches can be kitted from one order.",
    ],
    sections: [
      {
        heading: "What's in a rowing set",
        paragraphs: [
          "A set pairs a top with matching bottoms from the same style; several styles also allow the top to be ordered alone for athletes who only need one piece. Full club graphics can run across the whole garment.",
          "Tank-top versions suit warm-weather on-water sessions; short-sleeve sets cover cooler mornings, erg sessions and travel to regattas.",
        ],
      },
      {
        heading: "Ordering for a squad",
        paragraphs: [
          "Send one line per athlete with size and name if wanted. Heavyweights, lightweights, juniors and coxswains each get the right size while the club design stays identical across the crew.",
          "The design setup stays on file, so new crews each season re-order with an updated size list instead of starting again.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can we order the top without the bottoms?",
        a: "Yes. Several set styles can be ordered as a top only — check the product page or ask in your inquiry.",
      },
      {
        q: "Can the set carry our full club graphics?",
        a: "Yes. Club colors, blade graphics and sponsor marks can run across the whole set, approved on a mock-up first.",
      },
      {
        q: "Do you produce for school boat programs?",
        a: "Yes. School crews order from the same range with their school crest and colors, sized per athlete.",
      },
    ],
    links: [
      { href: "/resources/team-uniform-reorder-new-season", label: "How to reorder for a new season" },
      { href: "/team-jerseys", label: "Custom team jerseys" },
      { href: "/customization/custom-team-designs", label: "Custom team designs" },
    ],
  },
  {
    sportSlug: "running",
    typeSlug: "team-sets",
    name: "Running Uniform Sets",
    title: "Custom Running Uniform Sets for Clubs & Events",
    h1: "Custom Running & Fitness Uniform Sets for Clubs and Events",
    description:
      "Custom running and fitness uniform sets for clubs, gyms and events — matching top and bottoms in your colors with club logo and optional names. From 10 pieces.",
    intro: [
      "A matching running set gives a club or training group one identity from warm-up to finish line. This range gathers the running and fitness uniform sets in our catalogue — coordinating tops and bottoms produced to order in your colors, with youth and adult sizes in several styles.",
      "Add your club logo and optional member names, approve a mock-up, then order in size quantities collected over a few training nights — no per-runner roster needed.",
    ],
    sections: [
      {
        heading: "Sets for clubs, gyms and events",
        paragraphs: [
          "Clubs use a set as their standard training kit; gyms and fitness groups issue the same set to coaches and members; event organizers add date and sponsor artwork for a commemorative edition.",
          "Youth and adult sizes can be mixed in one order, which suits family running groups and school fitness programs.",
        ],
      },
      {
        heading: "Collecting sizes for a group order",
        paragraphs: [
          "The simplest method is a size tally: how many of each size you need. If you want names printed, add a name against each size — we confirm the list before production.",
          "Send the event or season date with your inquiry and we confirm a production schedule that lands before you need it.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can we order sets in size quantities without a roster?",
        a: "Yes. Size-quantity ordering is standard for running sets — send a tally of sizes and we produce to it.",
      },
      {
        q: "Can we add event artwork to the set?",
        a: "Yes. Event date, route or sponsor artwork can be added and is confirmed on a mock-up before production.",
      },
      {
        q: "Are youth sizes available?",
        a: "Several set styles are produced in youth and adult sizes and can be mixed in one order — ask us to confirm for your chosen style.",
      },
    ],
    links: [
      { href: "/teamwear-for/running-clubs", label: "Teamwear for running clubs" },
      { href: "/resources/teamwear-moq-explained-10-pieces", label: "MOQ from 10 pieces explained" },
      { href: "/customization/custom-team-logos", label: "Custom team logos" },
    ],
  },
  {
    sportSlug: "track-field",
    typeSlug: "team-jerseys",
    name: "Track & Field Jerseys",
    title: "Custom Track & Field Jerseys for School Teams",
    h1: "Custom Track & Field Jerseys for Schools and Clubs",
    description:
      "Custom track and field jerseys for school teams and clubs — men's and women's racing tops in your colors with crest and optional names. From 10 pieces.",
    intro: [
      "A track jersey is worn for seconds at a time and seen from every seat in the stand — it needs to be light, unmistakably yours and the same across every athlete. This range gathers the track and field jerseys in our catalogue, in men's and women's cuts, produced to order in your colors.",
      "Send your school or club crest, colors and athlete list, approve a mock-up, and each jersey is produced to the athlete's size. Sprinters, jumpers, throwers and distance runners can all wear the same kit.",
    ],
    sections: [
      {
        heading: "Choosing a track jersey",
        paragraphs: [
          "Mesh and lightweight tops are built for hot competition days; check each style for its cut and pattern. Gradient and check designs give a team look that reads clearly from a distance.",
          "Men's and women's cuts of the same design keep the whole squad consistent across every event from sprints to relays.",
        ],
      },
      {
        heading: "Bibs, names and numbers",
        paragraphs: [
          "Competition bibs are pinned to the front and back, so we plan crest and sponsor placement around that space — tell us if your athletes race with bibs and we keep those areas clear.",
          "Athlete names are optional. Many school teams print the school name and leave individual names off so jerseys can be reissued each season.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you keep the chest clear for bib numbers?",
        a: "Yes. We plan crest and logo placement around bib space — confirm the layout on the mock-up.",
      },
      {
        q: "Are men's and women's cuts both available?",
        a: "Yes. The range includes men's and women's track jerseys; mixed squads can order both in one order.",
      },
      {
        q: "Can the jersey be reused season to season?",
        a: "Yes. Order without individual names and the same jerseys can be reissued to new athletes each year.",
      },
    ],
    links: [
      { href: "/track-field", label: "All track & field teamwear" },
      { href: "/resources/mixed-size-team-orders-youth-adult", label: "Mixed-size team orders" },
      { href: "/customization/custom-team-colors", label: "Custom team colors" },
    ],
  },
  {
    sportSlug: "volleyball",
    typeSlug: "team-jerseys",
    name: "Volleyball Jerseys",
    title: "Custom Volleyball Jerseys with Names & Numbers",
    h1: "Custom Volleyball Jerseys with Your Crest, Names & Numbers",
    description:
      "Custom volleyball jerseys for school and club teams — men's and women's tops in your colors with crest, names, numbers and a contrasting libero version.",
    intro: [
      "A volleyball jersey has to move through jumps, dives and long rallies while keeping its print through constant floor contact. This range gathers the volleyball jerseys in our catalogue — men's and women's tops produced to order in your team colors.",
      "Choose a style, send your crest, colors and roster, and approve a mock-up before production. A contrasting libero jersey can be produced from the same design within the same order.",
    ],
    sections: [
      {
        heading: "Volleyball jersey styles",
        paragraphs: [
          "Short-sleeve and sleeveless cuts are included, shaped for court movement so the shirt doesn't interfere with spiking or setting. Men's and women's versions of the same design keep a mixed club or PE class looking consistent.",
          "Home and away colorways of one jersey are a common order for school and club teams that need a light kit and a dark kit.",
        ],
      },
      {
        heading: "Libero and team numbering",
        paragraphs: [
          "The libero wears a different color from the rest of the team. We produce the libero version in a contrasting colorway with the same crest and numbering style.",
          "Send the roster with names, numbers and sizes in one message; we confirm the breakdown so every jersey is printed to match.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can we get a contrasting libero jersey?",
        a: "Yes. Libero jerseys can be produced in a different colorway within the same order, keeping the same crest and numbering.",
      },
      {
        q: "Are women's and men's cuts available?",
        a: "Yes. Both are in the range and can be combined in one team order.",
      },
      {
        q: "Can we order two colorways for home and away?",
        a: "Yes. One jersey style can be produced in two colorways within the same order.",
      },
    ],
    links: [
      { href: "/resources/custom-volleyball-uniforms-guide", label: "Volleyball uniform guide" },
      { href: "/teamwear-for/schools", label: "Teamwear for schools" },
      { href: "/customization/custom-player-names-and-numbers", label: "Names & numbers" },
    ],
  },
];

export const comboPath = (sportSlug: string, typeSlug: string) =>
  `/${sportSlug}/${typeSlug}`;

const comboByKey = new Map(
  comboContent.map((combo): [string, ComboContent] => [
    `${combo.sportSlug}/${combo.typeSlug}`,
    combo,
  ]),
);

export function getCombo(sportSlug: string, typeSlug: string) {
  return comboByKey.get(`${sportSlug}/${typeSlug}`);
}
