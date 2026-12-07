/**
 * Long-form content for the taxonomy product-type pages (P2 content phase).
 * Same content rules as sport-content.ts: no invented MOQ / lead times /
 * fabric specs / client counts; only site-wide approved promises.
 */

export type TypePageContent = {
  slug: string;
  h1: string;
  intro: string[];
  sections: { heading: string; paragraphs: string[] }[];
  /** Type-specific FAQs shown after the shared ordering FAQ. */
  faqs: { q: string; a: string }[];
  links: { href: string; label: string }[];
};

const STANDARD_LINKS = [
  { href: "/how-to-order", label: "How ordering works" },
  { href: "/customization/custom-player-names-and-numbers", label: "Names & numbers" },
  { href: "/teamwear-for/schools", label: "Teamwear for schools" },
  { href: "/teamwear-for/amateur-sports-teams", label: "Teamwear for clubs" },
];

const SPORT_LINKS = [
  { href: "/basketball", label: "Basketball" },
  { href: "/soccer", label: "Soccer" },
  { href: "/volleyball", label: "Volleyball" },
  { href: "/racket-sports", label: "Racket sports" },
  { href: "/running", label: "Running" },
  { href: "/track-field", label: "Track & field" },
  { href: "/rowing", label: "Rowing" },
];

export const typePageContent: TypePageContent[] = [
  {
    slug: "team-sets",
    h1: "Custom Team Uniform Sets",
    intro: [
      "A coordinated set is the fastest way to make a squad look like a team: jersey and bottoms produced from the same style, in the same colors, with the same crest and numbering across every piece. Our team-set catalogue covers full kits for basketball, soccer, volleyball and more, all produced to order from your roster.",
      "Choose a set, send your colors and crest, and approve a digital mock-up of the complete kit before production. Every player's size is produced individually, so mixed youth and adult squads get a consistent look in pieces that actually fit.",
    ],
    sections: [
      {
        heading: "What's in a team set",
        paragraphs: [
          "Sets pair a game jersey with its matching shorts or bottoms, and can be extended with training shirts, warm-up tops and jackets from the same catalogue — all carrying your identity. Goalkeeper and libero editions can be produced in contrasting colorways within the same order.",
          "Because every piece is made to order, one set style can be produced in home and away colorways, or one template split across several teams in a league with a different color per team.",
        ],
      },
      {
        heading: "Ordering team sets",
        paragraphs: [
          "Send your roster — one line per player with size, name and number — and we confirm the size breakdown before production. Sets, training wear and coach apparel ship together as one coordinated team order with one invoice.",
          "Quotations are answered within one working day, and your set design stays on file for next season's re-orders with updated names only.",
        ],
      },
    ],
    faqs: [
      { q: "What counts as a team set?", a: "A set pairs a jersey with its matching shorts or bottoms from the same style. Training shirts, warm-up tops and jackets can be added from the same catalogue in one order." },
      { q: "Can one set style be produced in home and away versions?", a: "Yes. One set can be produced in two colorways within the same order — a common setup for school and club teams that need a light kit and a dark kit." },
    ],
    links: [
      { href: "/resources/worked-example-20-player-team-order", label: "Worked example: a 20-player team order" },
      { href: "/resources/how-to-order-custom-teamwear-school-team", label: "Guide: ordering for a school team" },
      ...SPORT_LINKS,
      ...STANDARD_LINKS,
    ],
  },
  {
    slug: "team-jerseys",
    h1: "Custom Team Jerseys with Names & Numbers",
    intro: [
      "The jersey is the identity piece of any team kit — the part fans recognize and players keep. Our jersey catalogue covers game shirts for basketball, soccer, volleyball, rowing and racket sports, plus training jerseys, all produced to order in your team colors with your crest applied in-house.",
      "Pick a style, send your logo and colors, and approve a digital mock-up before production. Player names and numbers are printed per roster — every player gets their own correct name and number in the font and color you choose.",
    ],
    sections: [
      {
        heading: "Jersey styles",
        paragraphs: [
          "The range includes sleeveless basketball shirts, short-sleeve soccer and volleyball jerseys, collared styles for tennis and club events, and lightweight rowing jerseys. Cuts span athletic-fitted through loose practice versions, across youth and adult sizing.",
          "One jersey style can carry multiple identities: home and away colorways, per-team variants for a league, or a distinct goalkeeper edition — all produced from the same base design within one order.",
        ],
      },
      {
        heading: "Decoration & sizing",
        paragraphs: [
          "Crest, sponsor marks, names and numbers are applied in-house to the layout approved on your mock-up. Sublimation is available for edge-to-edge designs, gradients and patterns without changing the fabric feel.",
          "Orders are produced to your size list — one line per player — so a squad of mixed youth and adult sizes receives shirts that fit, with numbering that matches your roster exactly.",
        ],
      },
    ],
    faqs: [
      { q: "Can jerseys be ordered without shorts?", a: "Yes. Jerseys can be ordered as single tops, or paired with shorts from the same catalogue as a full kit." },
      { q: "Can goalkeepers get a different jersey in the same order?", a: "Yes. A goalkeeper edition can be produced in a contrasting colorway within the same order, with the same crest and numbering." },
    ],
    links: [
      { href: "/resources/sublimation-vs-screen-printing-teamwear", label: "Sublimation vs screen printing" },
      { href: "/resources/sponsor-logos-artwork-rules", label: "Artwork rules for names & logos" },
      { href: "/basketball", label: "Basketball" },
      { href: "/soccer", label: "Soccer" },
      { href: "/volleyball", label: "Volleyball" },
      { href: "/racket-sports", label: "Racket sports" },
      { href: "/rowing", label: "Rowing" },
      ...STANDARD_LINKS,
    ],
  },
  {
    slug: "training-wear",
    h1: "Custom Training Wear for Teams & Academies",
    intro: [
      "Training wear takes the most abuse of any team apparel — daily sessions, repeated washing, drills and bibs — so durability and comfort matter more than match-day polish. Our training range covers practice shirts, bibs, training tops and drill wear produced from the catalogue in your team colors.",
      "Coaches and academies usually order training wear in bulk with the club crest and optional squad numbering. Approve the design on a digital mock-up, then order in size quantities or by roster — both work for training ranges.",
    ],
    sections: [
      {
        heading: "Training styles",
        paragraphs: [
          "The range includes short-sleeve and long-sleeve training tops, bibs and marker vests, drill shirts and lightweight pieces for gym work. Heavier-wear fabrics are used for daily-session kit; lightweight versions suit running and conditioning sessions.",
          "Academies commonly produce one training template across all age groups with the same crest, then differentiate squads by colorway — a simple way to keep forty students recognizable on one pitch.",
        ],
      },
      {
        heading: "Ordering training wear",
        paragraphs: [
          "Training wear can be ordered in size quantities without a per-player roster, which suits academies and schools running open sessions. Name printing stays available when you want individual pieces identified.",
          "Combine training wear with match kits and warm-up tops in one team order, and the design setup stays on file for term-by-term re-orders.",
        ],
      },
    ],
    faqs: [
      { q: "Can training wear be ordered in size quantities without a roster?", a: "Yes. Size-quantity ordering is standard for training wear — tell us how many of each size you need. Name printing is available when you want individual pieces identified." },
      { q: "Can training wear be combined with match kits?", a: "Yes. Training wear, match kits and warm-up tops ship as one coordinated team order with one invoice." },
    ],
    links: [
      { href: "/resources/team-training-wear-guide", label: "How to choose team training wear" },
      { href: "/soccer", label: "Soccer" },
      { href: "/basketball", label: "Basketball" },
      { href: "/running", label: "Running" },
      ...STANDARD_LINKS,
    ],
  },
  {
    slug: "sports-shorts",
    h1: "Custom Sports Shorts for Team Kits",
    intro: [
      "Shorts carry more variation between sports than any other kit piece: basketball wants a longer loose cut, soccer wants a light match fit, volleyball wants close court coverage. Our shorts catalogue covers each of these, produced to order in your team colors with crest and optional numbering.",
      "Pair any shorts style with a jersey from the same catalogue for a coordinated kit, or order shorts separately for training use. Sizes are produced per player from your roster, so mixed squads get pieces that fit.",
    ],
    sections: [
      {
        heading: "Shorts styles",
        paragraphs: [
          "The range includes longer basketball shorts, soccer match shorts, court-short volleyball cuts, training shorts and lightweight running versions. Waistbands, linings and pocket options vary by style — confirm the details on your mock-up before production.",
          "Team colors can cover the body, side panels and trim. Numbers on the leg are common for basketball and soccer kits; training shorts often stay plain with the crest only.",
        ],
      },
      {
        heading: "Ordering shorts",
        paragraphs: [
          "Shorts are ordered on the same roster as the jerseys in a kit order — one line per player with size and number. Re-ordering shorts alone for mid-season additions is easy because the design setup stays on file.",
        ],
      },
    ],
    faqs: [
      { q: "Can shorts match an existing jersey?", a: "Yes. Send a photo or the style reference of your jersey and we produce shorts in the same colors and trim." },
      { q: "Can numbers be printed on the leg?", a: "Yes. Player numbers on the leg are common for basketball and soccer kits; the placement is confirmed on your mock-up." },
    ],
    links: [
      { href: "/resources/team-uniform-size-list-template", label: "Team uniform size list template" },
      { href: "/basketball", label: "Basketball" },
      { href: "/soccer", label: "Soccer" },
      { href: "/volleyball", label: "Volleyball" },
      ...STANDARD_LINKS,
    ],
  },
  {
    slug: "sports-pants",
    h1: "Custom Team Sports Pants",
    intro: [
      "Sports pants cover the cold half of the season: warm-up layers before matches, winter training sessions and travel days. Our range includes training pants, track pants and warm-up bottoms produced from the catalogue in your team colors.",
      "Add your crest and optional name printing per player, approve the design on a mock-up, and combine pants with jackets or tracksuits in the same team order so the whole squad warm up looking like one team.",
    ],
    sections: [
      {
        heading: "Pants styles",
        paragraphs: [
          "The range includes fitted training pants, straight track pants and warm-up bottoms with zips or cuffs depending on the style. Athletic cuts suit pitch sessions; straight cuts suit travel and bench use.",
          "Team colors can cover the body and side panels, with the crest on the thigh or hip. Player names on the leg are optional and produced per roster.",
        ],
      },
      {
        heading: "Ordering pants",
        paragraphs: [
          "Pants are produced to your size list like every other catalogue piece — mixed youth and adult sizes in one order are normal. Combine with tracksuits and jackets for a complete cold-season kit.",
        ],
      },
    ],
    faqs: [
      { q: "Can pants and jackets be ordered as a matching tracksuit?", a: "Yes. Pants can be paired with a jacket from the same catalogue as a tracksuit look, ordered together in one production run." },
      { q: "Are pants produced per player like jerseys?", a: "Yes. Each pair is produced to the size on your roster, so mixed youth and adult sizes can sit in one order." },
    ],
    links: [
      { href: "/resources/teamwear-lead-times-season-deadline", label: "Teamwear lead times & season deadlines" },
      { href: "/tracksuits", label: "Custom tracksuits" },
      { href: "/team-jackets", label: "Custom team jackets" },
      { href: "/training-wear", label: "Custom training wear" },
      ...STANDARD_LINKS,
    ],
  },
  {
    slug: "team-polos",
    h1: "Custom Team Polos & Club Shirts",
    intro: [
      "The collared polo is the apparel of record for clubs: coach and staff editions, registration days, travel squads and events where a jersey is too sporty and a shirt is too formal. Our polo catalogue is produced to order in your club colors with embroidered or printed crest.",
      "Choose a style, send your crest and colors, and approve a digital mock-up before production. Polos are ordered in size quantities or by roster, and staff and player editions can share one design with different placements.",
    ],
    sections: [
      {
        heading: "Polo styles",
        paragraphs: [
          "The range covers classic collared polos and performance-fabric versions suited to court and field use. Colors can cover the body, collar and trim, with crest on the chest and sponsor marks on the sleeve or back.",
          "Clubs commonly order one polo design across coaches, committee and volunteers, with role differences handled through color or placement rather than a new design.",
        ],
      },
      {
        heading: "Ordering polos",
        paragraphs: [
          "Polos are a natural add-on to any team order — include them with kits, training wear or jackets for one combined shipment. The design setup stays on file, so annual general meetings and new-season staff shirts are quick re-orders.",
        ],
      },
    ],
    faqs: [
      { q: "Can polos carry both a crest and a sponsor logo?", a: "Yes. The crest sits on the chest and sponsor marks can be placed on the sleeve or back — confirm the layout on your mock-up." },
      { q: "Can coaches and players share one polo design?", a: "Yes. One design can be produced in different colorways for staff and players within the same order." },
    ],
    links: [
      { href: "/resources/sponsor-logos-artwork-rules", label: "Artwork rules for names & logos" },
      { href: "/racket-sports", label: "Racket sports" },
      { href: "/training-wear", label: "Custom training wear" },
      { href: "/customization/custom-team-logos", label: "Custom team logos" },
      ...STANDARD_LINKS,
    ],
  },
  {
    slug: "sports-singlets",
    h1: "Custom Sports Singlets for Racing & Training",
    intro: [
      "Singlets are the lightest piece in teamwear — worn for races, athletics competition and hot-weather training where every gram matters. Our singlet catalogue covers racing cuts for running, athletics and training use, produced to order in your team colors.",
      "Club singlets carry bold sublimated graphics without changing the fabric feel, while athletics versions keep the chest and back clear for competition bib numbers. Approve the layout on a digital mock-up before production.",
    ],
    sections: [
      {
        heading: "Singlet styles",
        paragraphs: [
          "The range includes racing singlets, athletics cuts for track and field, and sleeveless training tops. Cuts are athletic but non-restrictive, in quick-dry performance fabrics suited to endurance use.",
          "Running clubs order singlets in size quantities with optional member names; athletics squads order per athlete with bib-friendly print placement planned from the start.",
        ],
      },
      {
        heading: "Ordering singlets",
        paragraphs: [
          "Send size quantities or a roster — both work. Combine singlets with shorts, tees and club jackets for a full seasonal range from one inquiry, with quotations answered within one working day.",
        ],
      },
    ],
    faqs: [
      { q: "Can the chest be kept clear for bib numbers?", a: "Yes. Print placement is planned around bib space for competition singlets — confirm the layout on your mock-up." },
      { q: "Can singlets be ordered in size quantities?", a: "Yes. Running clubs commonly order singlets by size quantity with optional member names; athletics squads can order per athlete instead." },
    ],
    links: [
      { href: "/resources/teamwear-moq-explained-10-pieces", label: "MOQ from 10 pieces explained" },
      { href: "/running", label: "Running" },
      { href: "/track-field", label: "Track & field" },
      { href: "/teamwear-for/running-clubs", label: "Teamwear for running clubs" },
      ...STANDARD_LINKS,
    ],
  },
  {
    slug: "team-jackets",
    h1: "Custom Team Jackets & Warm-Up Outerwear",
    intro: [
      "Team jackets are the piece that travels: the bench, the bus, the walk to the pitch and the cold-season training session. Our jacket catalogue covers warm-up and bench outerwear produced from the catalogue in your team colors with your crest.",
      "Pair jackets with matching pants for a full tracksuit look, or order standalone bench jackets for coaches and staff. Every piece is produced to order — approve the design on a mock-up, then sizes are produced to your roster.",
    ],
    sections: [
      {
        heading: "Jacket styles",
        paragraphs: [
          "The range includes zip-up warm-up jackets, bench coats and lightweight wind layers depending on the sport range. Colors cover the body and panels with crest on the chest and optional player names on the back.",
          "Coach editions are a common addition — same design, different colorway — so staff are identifiable on the sideline without a separate design process.",
        ],
      },
      {
        heading: "Ordering jackets",
        paragraphs: [
          "Jackets are produced to your size list and combine naturally with pants and training wear in one cold-season order. The design setup stays on file for staff additions and next-season re-orders.",
        ],
      },
    ],
    faqs: [
      { q: "Can jackets be ordered on their own?", a: "Yes. Jackets can be ordered standalone for the bench, travel and cold-season training, or paired with matching pants." },
      { q: "Can coaches get a different colorway?", a: "Yes. A coach edition in a different colorway can be added to the same order, so staff are identifiable on the sideline." },
    ],
    links: [
      { href: "/resources/teamwear-lead-times-season-deadline", label: "Teamwear lead times & season deadlines" },
      { href: "/tracksuits", label: "Custom tracksuits" },
      { href: "/sports-pants", label: "Custom sports pants" },
      { href: "/teamwear-for/sports-academies", label: "Teamwear for academies" },
      ...STANDARD_LINKS,
    ],
  },
  {
    slug: "hoodies-sweatshirts",
    h1: "Custom Team Hoodies & Sweatshirts",
    intro: [
      "Hoodies are the teamwear piece players actually wear everywhere — before matches, at school, around town — which makes them the highest-visibility branding your club can order. Our hoodie catalogue covers pullover and zip styles produced to order in your team colors.",
      "Bold crest placement on the chest or back, optional player names and numbers, and club colors across the body and hood. Approve the design on a digital mock-up, then order in size quantities or per roster.",
    ],
    sections: [
      {
        heading: "Hoodie styles",
        paragraphs: [
          "The range includes pullover hoodies, zip-up versions and crew sweatshirts for members who prefer a collarless cut. Fleece-weight styles suit winter seasons; lighter versions work for indoor gyms and spring sessions.",
          "Clubs and schools use hoodies for everything from squad kit to fundraisers and freshers merch — one design serves all of it, ordered in whichever size quantities each group needs.",
        ],
      },
      {
        heading: "Ordering hoodies",
        paragraphs: [
          "Hoodies can be ordered in size quantities without a roster — ideal for merch runs and fan apparel. Name and number printing stays available for squad editions. Combine with the rest of the team order for one shipment.",
        ],
      },
    ],
    faqs: [
      { q: "Can hoodies be ordered without player names?", a: "Yes. Hoodies can be ordered in size quantities with the crest only; names and numbers are optional for squad editions." },
      { q: "Do you offer zip-up and pullover styles?", a: "Yes. The range includes pullover hoodies, zip-up versions and crew sweatshirts — choose the style that suits your group." },
    ],
    links: [
      { href: "/resources/team-uniform-reorder-new-season", label: "How to reorder for a new season" },
      { href: "/team-jackets", label: "Custom team jackets" },
      { href: "/tracksuits", label: "Custom tracksuits" },
      { href: "/teamwear-for/university-clubs", label: "Teamwear for university clubs" },
      ...STANDARD_LINKS,
    ],
  },
  {
    slug: "sports-t-shirts",
    h1: "Custom Sports T-Shirts for Teams & Events",
    intro: [
      "The sports t-shirt is the most flexible piece in the catalogue: training sessions, event commemoratives, volunteer shirts, staff apparel and merch drops all start from the same base. Our t-shirt range is produced to order in your colors with your artwork applied in-house.",
      "Send your logo or event artwork and approve it on a digital mock-up before production. Order in size quantities or per roster — both are normal for tees, and names or numbers can be added individually when needed.",
    ],
    sections: [
      {
        heading: "T-shirt styles",
        paragraphs: [
          "The range covers short-sleeve training tees, long-sleeve versions for cooler sessions and event-weight shirts for one-off commemoratives. Fabrics are quick-dry performance knits suited to sport use, not fashion blanks.",
          "Event organizers combine participant tees, volunteer shirts and staff editions in one run with different colors per group — one order, one deadline, everything arrives together.",
        ],
      },
      {
        heading: "Ordering t-shirts",
        paragraphs: [
          "Size-quantity ordering is standard for tees. For events, send the date with your inquiry and we confirm a production schedule that lands before the event — quotations are answered within one working day.",
        ],
      },
    ],
    faqs: [
      { q: "Can t-shirts be used for event and volunteer shirts?", a: "Yes. Event shirts, volunteer tees and staff editions can be combined in one run with different colors per group." },
      { q: "Can names and numbers be added to t-shirts?", a: "Yes. Names and numbers can be applied per piece when you send the name and size list." },
    ],
    links: [
      { href: "/resources/team-kit-design-ideas-small-clubs", label: "Team kit design ideas" },
      { href: "/running", label: "Running" },
      { href: "/training-wear", label: "Custom training wear" },
      { href: "/teamwear-for/tournament-organizers", label: "Teamwear for events" },
      ...STANDARD_LINKS,
    ],
  },
  {
    slug: "tracksuits",
    h1: "Custom Team Tracksuits",
    intro: [
      "A tracksuit is how a team arrives: warm-up areas, travel days, call rooms and the walk from the bus — the matching top and bottom set that makes a squad recognizable before the kit goes on. Our tracksuit catalogue is produced to order in your team colors with crest and optional names.",
      "Choose a style, send your colors and crest, and approve the full set on a digital mock-up before production. Tracksuits are produced to your roster like every catalogue piece, so mixed youth and adult squads each get a set that fits.",
    ],
    sections: [
      {
        heading: "Tracksuit styles",
        paragraphs: [
          "The range pairs zip-up tops with matching bottoms in fitted athletic and straight travel cuts. Colors cover body, panels and trim, with the crest on the chest and player names optional on the top or leg.",
          "Schools and clubs commonly order tracksuits as the cold-season companion to match kits — one design identity across both, ordered together in one team order.",
        ],
      },
      {
        heading: "Ordering tracksuits",
        paragraphs: [
          "Send the roster with sizes; tracksuits ship with the rest of the team order as one coordinated delivery. The design setup stays on file for new-season additions and staff editions.",
        ],
      },
    ],
    faqs: [
      { q: "Is a tracksuit one product or two?", a: "A tracksuit pairs a zip-up top with matching bottoms. The two can also be ordered separately as jackets and pants." },
      { q: "Can tracksuits be produced to individual sizes?", a: "Yes. Each top and bottom is produced to the size on your roster, so a player can take a different size top and bottom." },
    ],
    links: [
      { href: "/resources/team-uniform-reorder-new-season", label: "How to reorder for a new season" },
      { href: "/team-jackets", label: "Custom team jackets" },
      { href: "/sports-pants", label: "Custom sports pants" },
      { href: "/track-field", label: "Track & field" },
      ...STANDARD_LINKS,
    ],
  },
  {
    slug: "accessories",
    h1: "Custom Team Accessories",
    intro: [
      "Team accessories to add to a kit order: captain armbands, socks, shin guards, goalkeeper gloves, towel wristbands and a cheerleading accessories set. Each style is made to order, so the pieces can be produced in your team colors with your crest alongside your jerseys, shorts and training wear.",
      "Pick a style and tell us the colors and logos you need. We send a digital mock-up for approval before production, and your quotation arrives within one working day.",
    ],
    sections: [
      {
        heading: "Accessories in the range",
        paragraphs: [
          "Captain armbands mark the captain on match day. Shin guards come in plain insert and strapped club versions for soccer players, and goalkeeper gloves are made for the keepers in your squad. Socks cover a marathon style for runners and a kids' four-piece set.",
          "Towel wristbands are listed as a single piece, and the cheerleading accessories set is a five-piece pack. Check each product page for the reference colorways shown in its gallery.",
        ],
      },
      {
        heading: "Adding accessories to a team order",
        paragraphs: [
          "Accessories can be ordered on their own or combined with a full kit so everything arrives as one delivery. The minimum order is 10 pieces per style, and production runs from 15 days with the schedule confirmed in your quotation.",
          "Once you approve a design, the style and print setup are kept on file, so a re-order later in the season repeats the same accessory without redoing the artwork.",
        ],
      },
    ],
    faqs: [
      { q: "Can accessories be ordered together with our team kit?", a: "Yes. Accessories can be added to the same order as jerseys, shorts and training wear and shipped as one delivery." },
      { q: "Can our logo and colors go on an accessory?", a: "Tell us the colors and logos you need and we show them on the digital mock-up before production. You approve the mock-up first." },
      { q: "What is the minimum order for accessories?", a: "Orders start from 10 pieces per style. Ask us for a quotation and we confirm the details within one working day." },
    ],
    links: [
      { href: "/soccer", label: "Soccer" },
      { href: "/running", label: "Running" },
      { href: "/sportswear", label: "Sportswear" },
      { href: "/how-to-order", label: "How ordering works" },
      { href: "/customization", label: "Customization options" },
      { href: "/teamwear-for/schools", label: "Teamwear for schools" },
    ],
  },
];

export const typePageContentBySlug = new Map(
  typePageContent.map((content): [string, TypePageContent] => [
    content.slug,
    content,
  ]),
);

/**
 * Extra editorial sections appended to each type page (shown between the
 * base sections and the "by sport" cross-links).
 */
export const typePageExtraSections: Record<
  string,
  { heading: string; paragraphs: string[] }[]
> = {
  "team-sets": [
    {
      heading: "Sets for different squad sizes",
      paragraphs: [
        "A set order scales with your squad. A small club can order one set per player from the 10-piece minimum, mixing youth and adult sizes on the same roster; a school or league can run into the hundreds with the same design and the same per-piece sizing.",
        "Coaches, managers and substitutes can be added to the roster in the same style, and spare sets in common sizes are a sensible addition for kits that get worn every week.",
      ],
    },
    {
      heading: "Re-orders and mid-season additions",
      paragraphs: [
        "New players arrive mid-season and kits wear out. Because the approved design is kept on file, a re-order only needs an updated size list — the artwork, colors and numbering style carry over exactly.",
        "Send the re-order through the same inquiry page and you receive a fresh quotation within one working day, with the production schedule confirmed in writing before anything starts.",
      ],
    },
  ],
  "team-jerseys": [
    {
      heading: "Home, away and special editions",
      paragraphs: [
        "One jersey template can be produced in several colorways within a single order: a light home shirt, a dark away shirt and a training colorway for practice. Goalkeeper and libero versions can be added in contrasting colors from the same design.",
        "Commemorative editions — an anniversary, a tournament or a charity fixture — are produced the same way. Send the extra artwork and we show it on the mock-up before the full run is made.",
      ],
    },
    {
      heading: "Youth and adult squads in one order",
      paragraphs: [
        "Every jersey is cut to the size on your roster, so a single order can cover a youth academy and its senior team in the same design. There are no fixed size runs to work around.",
        "If you are collecting sizes from parents or players, the size list template in our resources section gives everyone the same format to fill in, which makes the breakdown quick to confirm.",
      ],
    },
  ],
  "training-wear": [
    {
      heading: "One design, several squads",
      paragraphs: [
        "Training wear is where most clubs standardize: one shirt design, ordered in size quantities, with a different colorway per age group or squad so coaches can split teams instantly without bibs.",
        "Because each piece is made to order, there is no leftover stock to manage — order the quantity you need for the season and re-order the same design when the next group comes through.",
      ],
    },
    {
      heading: "Training wear for schools and academies",
      paragraphs: [
        "School PE programs and academies order training wear in bulk, mixing youth and adult sizes to cover every grade. A club logo on the chest keeps the group identifiable on the pitch or in the hall.",
        "Names and numbers are optional on training pieces. Many programs leave them off so shirts can be reissued each term; add them if you want each piece assigned to one player.",
      ],
    },
  ],
  "sports-shorts": [
    {
      heading: "Shorts for each sport",
      paragraphs: [
        "Basketball shorts are cut longer and looser; soccer and racket-sport shorts are shorter and lighter for constant running and lunging. The range covers all of them, produced in your colors with matching trim so the bottom half of the kit reads as part of the same design.",
        "Check each product page for the cut and features, and tell us which jersey you are pairing with so we match the colors and side panels.",
      ],
    },
    {
      heading: "Re-ordering shorts mid-season",
      paragraphs: [
        "Shorts take more abuse than most pieces of a kit, so replacements are common. Your shorts design is kept on file, which makes a mid-season top-up a simple re-order with a new size list.",
        "Order shorts on their own from 10 pieces per style, in size quantities or per roster — whichever suits how you collect sizes from the squad.",
      ],
    },
  ],
  "sports-pants": [
    {
      heading: "Pants for warm-up and travel",
      paragraphs: [
        "Team pants are worn before the match, on the bench and on the bus. Stretch woven styles suit warm-ups and footwork drills; straighter cuts work as travel and sideline wear for coaches and players alike.",
        "Club colors and crest can run across the whole garment, with player names on the leg as an option. Send your existing shirt or jacket as a reference and we match the colors and trim.",
      ],
    },
    {
      heading: "Matching pants to jackets",
      paragraphs: [
        "Pants and jackets from the same range can be produced as a coordinated warm-up suit in one order, with the same crest placement and colors on both pieces.",
        "Youth and adult sizes can be mixed freely, so a full squad from juniors to coaches can be kitted from a single roster.",
      ],
    },
  ],
  "team-polos": [
    {
      heading: "Polos for coaches and staff",
      paragraphs: [
        "A collared polo gives coaches, bench staff and team managers a smarter look for travel days, presentations and sideline duties, while keeping the club crest visible.",
        "Polos can be added to a match-kit order so everything arrives in one shipment, with the same artwork setup already on file.",
      ],
    },
    {
      heading: "Club shops and merch",
      paragraphs: [
        "Polos also work as club merchandise for supporters and families. Order in size quantities for a merch run and re-order the same design when stock runs low.",
        "Embroidered or printed crests are both possible — tell us which you prefer and we confirm it on the mock-up.",
      ],
    },
  ],
  "sports-singlets": [
    {
      heading: "Singlets for competition",
      paragraphs: [
        "A singlet is the lightest top in the range — no sleeves, minimal weight, free shoulder movement — which is why basketball, running and track athletes race in them. Each style can be produced in your colors with numbers front and back.",
        "For track and field, tell us if your athletes race with bibs and we plan crest and sponsor placement around that space.",
      ],
    },
    {
      heading: "Club and event singlets",
      paragraphs: [
        "Running clubs and event organizers use singlets as a race-day top for members and volunteers. Event artwork, dates and sponsor marks can be added and are confirmed on a mock-up first.",
        "Order in size quantities collected from a simple tally, or per roster if you want each name printed.",
      ],
    },
  ],
  "team-jackets": [
    {
      heading: "Bench and travel jackets",
      paragraphs: [
        "A team jacket keeps substitutes warm on the bench and gives the whole squad a matching look on travel days. Crest and player names can be applied to the same positions as the playing kit.",
        "Coaches and staff versions can be ordered in the same style and colors, so the whole group travels as one team.",
      ],
    },
    {
      heading: "Adding jackets to a team order",
      paragraphs: [
        "Jackets can be combined with match kits, training wear and hoodies in one order with one invoice. Sizes follow the same roster as the rest of the kit, so each player gets one consistent size across every piece.",
        "Because jackets sit outside the playing kit, they are often ordered in size quantities for a squad plus spares — tell us how you want to split it.",
      ],
    },
  ],
  "hoodies-sweatshirts": [
    {
      heading: "Hoodies for squads and supporters",
      paragraphs: [
        "A hoodie is the piece players reach for after training and the one parents and supporters ask for. The same design can be ordered for the squad and extended to a wider merch run in size quantities.",
        "Bold crest placement on the chest or back keeps the club visible away from the game, with player names as an option.",
      ],
    },
    {
      heading: "Merch runs and fundraisers",
      paragraphs: [
        "Hoodies are a popular fundraiser for clubs and school groups: collect sizes and payment first, then order the exact quantity. The minimum of 10 pieces per style makes a small first run possible.",
        "Re-order the same design later without redoing the artwork — the setup stays on file.",
      ],
    },
  ],
  "sports-t-shirts": [
    {
      heading: "T-shirts for training and events",
      paragraphs: [
        "A team t-shirt is the most flexible piece in any kit: training top, camp shirt, event giveaway or warm-weather casual wear, all produced in your colors with your logo.",
        "Event organizers add dates and sponsor artwork for a commemorative edition; clubs add squad numbers for a training shirt that doubles as merch.",
      ],
    },
    {
      heading: "Sizing and ordering tees",
      paragraphs: [
        "T-shirts are usually ordered in size quantities rather than per roster. Send a tally of sizes and we produce to that list; youth and adult sizes can be mixed in one order.",
        "Names and numbers can be added per piece if you want each shirt assigned — send the list and we confirm it before production.",
      ],
    },
  ],
};
