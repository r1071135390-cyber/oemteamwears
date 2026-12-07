export type Customization = {
  slug: string;
  name: string;
  headline: string;
  title: string;
  description: string;
  intro: string[];
  provide: string[];
  process: { step: string; text: string }[];
  examples: string[];
  /** How the option applies to each sport, linking to a sport-specific listing. */
  sportExamples: { sport: string; href: string; text: string }[];
  faqs: { q: string; a: string }[];
  /** Extra sidebar links (downloads and related guides). */
  links?: { href: string; label: string }[];
};

export const customizationOptions: Customization[] = [
  {
    slug: "custom-team-logos",
    name: "Custom Team Logos",
    headline: "Your crest on every piece",
    title: "Custom team logo printing and embroidery",
    description:
      "Print or embroider your team crest, club badge or sponsor logo on any catalogue style. Send your artwork and we apply it across the full order.",
    intro: [
      "A team logo is what turns a catalogue style into your kit. We apply your crest, club badge or sponsor marks to any style in the catalogue — chest, sleeve, back or leg placement.",
      "Send your artwork in any common format. If it needs redrawing or cleaning up, we handle that before production and confirm the result with a digital mock-up.",
    ],
    provide: [
      "Logo file — PNG, JPG, PDF, AI or a clear photo",
      "Preferred size and placement (chest, sleeve, back, leg)",
      "Sponsor or partner logos, if any",
    ],
    process: [
      {
        step: "Send artwork",
        text: "Attach your logo with your inquiry — any format works, even a photo of a printed badge.",
      },
      {
        step: "Mock-up approval",
        text: "We place the logo on your chosen style and send a digital mock-up for approval.",
      },
      {
        step: "Production",
        text: "The approved logo is applied to every piece in the order.",
      },
    ],
    examples: [
      "A Sunday-league football club adds its crest to 14 home kits",
      "A corporate team places the company logo on the chest of inter-department shirts",
      "An academy prints its badge on student training tops and coach jackets",
    ],
    sportExamples: [
      {
        sport: "Basketball",
        href: "/basketball/team-jerseys",
        text: "Crest on the chest, sponsor mark on the back and numbers front and rear — one print layout for the whole squad.",
      },
      {
        sport: "Soccer",
        href: "/soccer/team-jerseys",
        text: "Club badge beside a sponsor logo, with league patches added where the competition requires them.",
      },
      {
        sport: "Racket sports",
        href: "/racket-sports/team-jerseys",
        text: "A small club crest on the chest keeps a light shirt clean and comfortable in play.",
      },
      {
        sport: "Rowing",
        href: "/rowing/team-sets",
        text: "Club colors and blade graphics across the whole set, with the crest placed clear of seams.",
      },
    ],
    faqs: [
      {
        q: "My logo is low resolution — can you still use it?",
        a: "Usually yes. We clean up or redraw artwork before production and show you the result on a mock-up first.",
      },
      {
        q: "Can we add sponsor logos alongside the crest?",
        a: "Yes. Team crest and sponsor marks can be placed together — send us the layout you want and we confirm it on the mock-up.",
      },
      {
        q: "Where should our logo go on the jersey?",
        a: "Chest placement is standard for a crest, with sponsor marks on the back or sleeve. Tell us your preferred layout and we show it on the mock-up before production.",
      },
    ],
  },
  {
    slug: "custom-team-colors",
    name: "Custom Team Colors",
    headline: "Your colors, matched exactly",
    title: "Custom team colors and colorways",
    description:
      "Match your club colors on any catalogue style — fabric colors, trim, collar and panel combinations built around your team identity.",
    intro: [
      "Every catalogue style can be produced in your team colors: primary fabric, secondary panels, collar, trim and cuff details are all configurable.",
      "Send us your colors as a reference — a Pantone code, a photo of your current kit, or simply your club colors in words. We match them in fabric and print and confirm on a mock-up.",
    ],
    provide: [
      "Team colors — Pantone codes, hex values or reference photos",
      "Which areas get which color (body, panels, collar, trim)",
      "Any color rules, like home vs away variants",
    ],
    process: [
      {
        step: "Share your colors",
        text: "Send references with your inquiry — photos of your current kit work perfectly.",
      },
      {
        step: "Colorway mock-up",
        text: "We apply your colors to the chosen style and send a mock-up for approval.",
      },
      {
        step: "Production",
        text: "The approved colorway is applied across every piece in the order.",
      },
    ],
    examples: [
      "A community league uses one template with a different colorway per team",
      "A school orders home and away versions of the same basketball jersey",
      "A gym matches staff apparel to its exact brand colors",
    ],
    sportExamples: [
      {
        sport: "Basketball",
        href: "/basketball/team-jerseys",
        text: "A light home kit and a dark away kit from the same jersey style.",
      },
      {
        sport: "Soccer",
        href: "/soccer/training-wear",
        text: "One training top in a different colorway for each age group in an academy.",
      },
      {
        sport: "Volleyball",
        href: "/volleyball/team-jerseys",
        text: "Team colors for the squad plus a contrasting libero version in the same order.",
      },
      {
        sport: "Rowing",
        href: "/rowing/team-sets",
        text: "Blade colors carried across the whole rowing set.",
      },
    ],
    faqs: [
      {
        q: "Can you match exact Pantone colors?",
        a: "We match colors as closely as fabric and print allow, and confirm the result on a mock-up before production so there are no surprises.",
      },
      {
        q: "Can different teams in one league get different colors?",
        a: "Yes. One template can be produced in multiple colorways within the same order — common for leagues and tournaments.",
      },
      {
        q: "Can we see the colors on a mock-up before ordering?",
        a: "Yes. The mock-up shows your colorway on the chosen style; once you approve it, the same colors are applied across the whole order.",
      },
    ],
  },
  {
    slug: "custom-player-names-and-numbers",
    name: "Custom Names & Numbers",
    headline: "Every player, named and numbered",
    title: "Custom player names and numbers",
    description:
      "Per-player names and numbers on any jersey or jacket. Send your roster and every player gets the right name and number, in the font and color you choose.",
    intro: [
      "Names and numbers are applied per player, per piece. Send your roster — name, number and size for each player — and we produce each shirt individually so number 7 gets number 7.",
      "Choose your font style, color and placement. Names across the back, numbers on chest and back, numbers on shorts — all handled in the same order.",
    ],
    provide: [
      "Roster list — player name, number and size for each piece",
      "Font style and color for names and numbers",
      "Placement — back, chest, shorts or sleeves",
    ],
    process: [
      {
        step: "Send the roster",
        text: "A simple list or spreadsheet: name, number and size per player.",
      },
      {
        step: "Confirm the layout",
        text: "We confirm font, color and placement on a mock-up before production.",
      },
      {
        step: "Individual production",
        text: "Each piece is printed to the roster — no manual counting, no mix-ups.",
      },
    ],
    examples: [
      "A basketball team sends 12 players' names and numbers with their size list",
      "An academy numbers 40 training tops for three different student groups",
      "A club re-orders last season's kit with new player names only",
    ],
    sportExamples: [
      {
        sport: "Basketball",
        href: "/basketball/team-jerseys",
        text: "Names across the back, numbers on chest and back, and leg numbers on matching shorts.",
      },
      {
        sport: "Soccer",
        href: "/soccer/team-jerseys",
        text: "Squad numbers and player names per shirt, including a separately numbered goalkeeper jersey.",
      },
      {
        sport: "Track & Field",
        href: "/track-field/team-jerseys",
        text: "Athlete names kept clear of the bib area on race day.",
      },
      {
        sport: "Racket sports",
        href: "/racket-sports/team-jerseys",
        text: "Names only, or names and numbers, in the style the club prefers.",
      },
    ],
    faqs: [
      {
        q: "What if our roster changes after ordering?",
        a: "Contact us as soon as possible — if production has not started on those pieces, roster changes are free of complications. Later changes may not be possible, so double-check the list before sending.",
      },
      {
        q: "Can numbers be on both the back and the shorts?",
        a: "Yes. Chest numbers, back numbers and shorts numbers can be combined in one order with a consistent font.",
      },
      {
        q: "Can we choose the font for names and numbers?",
        a: "Yes. Tell us the font style you want, or ask us to recommend one — font, color and placement are all confirmed on the mock-up before production.",
      },
    ],
  },
  {
    slug: "team-roster-ordering",
    name: "Team Roster Ordering",
    headline: "One roster, every player's size",
    title: "Team Roster Ordering: Sizes Per Player",
    description:
      "Order team uniforms by roster: list each player's name, number and size, and we produce every piece to your list. Mixed youth and adult sizes in one order.",
    intro: [
      "A team order starts with a roster, not with a size curve. Instead of guessing how many smalls and larges you need, list every player once — name, number and size — and we produce each piece to that list. Quantities per size are counted from the roster, so nothing has to be calculated by hand.",
      "Rosters can mix youth and adult sizes in one order and can cover several styles at once — jerseys, shorts and training wear for the same squad under one reference. Send the list in our template or in any spreadsheet, or enter the players directly on the product order form.",
      "Before anything goes into production you approve a digital mock-up showing how names and numbers sit on the garment. If a player's details change after you send the roster, tell us as early as possible — changes are simplest before production starts.",
    ],
    provide: [
      "Roster list — one line per player: name, number and size",
      "Which style each player receives, if the order covers more than one garment",
      "Font and color for names and numbers, or ask us to recommend",
      "Team colors, crest and sponsor logos, if they are not already confirmed",
    ],
    process: [
      {
        step: "Download the template",
        text: "Use our CSV template or your own spreadsheet. Columns: Name, Number, Size — one row per player.",
      },
      {
        step: "Send it with your inquiry",
        text: "Attach the roster on the inquiry page (CSV or Excel) or enter players one by one on the product order form. You receive a quotation within one working day.",
      },
      {
        step: "Confirm on the mock-up",
        text: "We confirm the placement, font and color of names and numbers on a digital mock-up before production.",
      },
      {
        step: "Production to your list",
        text: "Each piece is produced to the roster. Lead time is from 15 days, confirmed with your quotation. The minimum is 10 pieces per style.",
      },
    ],
    examples: [
      "A school basketball team lists 15 players from youth to adult sizes in one roster",
      "A football club sends the same squad in two styles — match kit and training top",
      "A club re-orders its kit with a roster that adds three new players and drops two",
    ],
    sportExamples: [
      {
        sport: "Basketball",
        href: "/basketball/team-sets",
        text: "One roster with separate jersey and shorts sizes for each player.",
      },
      {
        sport: "Soccer",
        href: "/soccer/training-wear",
        text: "Match kit and training top for the same squad in one roster.",
      },
      {
        sport: "Volleyball",
        href: "/volleyball/team-jerseys",
        text: "Squad roster plus a libero jersey in a contrasting colorway.",
      },
      {
        sport: "Rowing",
        href: "/rowing/team-sets",
        text: "Crew list from stroke to bow, with coxswain and coach sizes added.",
      },
    ],
    faqs: [
      {
        q: "What format should the roster be in?",
        a: "Any spreadsheet works: CSV or Excel, with one row per player and columns for name, number and size. Our template is a three-column CSV you can download from this page. If your list is short, you can also type it into the notes field.",
      },
      {
        q: "Can we mix youth and adult sizes in one roster?",
        a: "Yes. Each line carries its own size, so youth and adult sizes can be combined in a single order as long as the total reaches the minimum of 10 pieces per style.",
      },
      {
        q: "Do quantities have to follow a fixed size run?",
        a: "No. There are no preset size curves. If five players need XL and one needs S, the order is five XL and one S — the roster decides the quantities.",
      },
      {
        q: "Can one roster cover jerseys and shorts together?",
        a: "Yes. Add a column for the garment, or send one sheet per style. All items are combined into one order with one quotation.",
      },
      {
        q: "What happens if a player's name or size changes?",
        a: "Tell us as soon as you know. Changes are straightforward before production starts; once a piece is printed the change may not be possible, so check the roster carefully before you approve the mock-up.",
      },
    ],
    links: [
      {
        href: "/templates/team-roster-template.csv",
        label: "Download the roster template (CSV)",
      },
      {
        href: "/resources/team-uniform-size-list-template",
        label: "How to build a size list",
      },
      {
        href: "/resources/mixed-size-team-orders-youth-adult",
        label: "Mixed-size team orders",
      },
    ],
  },
  {
    slug: "custom-team-designs",
    name: "Custom Team Designs",
    headline: "Bring us your own design",
    title: "Custom team designs from your artwork",
    description:
      "Have your own kit design? Send sketches, reference photos or full artwork — we produce your design on quality fabric with full sublimation for your squad order.",
    intro: [
      "Beyond catalog styles, we produce fully custom designs. Send a sketch, a photo of a kit you like, or complete print-ready artwork — our team turns it into a production-ready design.",
      "You approve a digital mock-up before anything is produced, and a pre-production photo can be arranged for full-design orders. The result is your design, on quality fabric, at catalogue-order quantities.",
    ],
    provide: [
      "Your design — sketch, reference photo or print-ready artwork",
      "Colors and placement of logos, names and numbers",
      "Any fabric or fit preferences",
    ],
    process: [
      {
        step: "Send your concept",
        text: "Sketches, reference kits or finished artwork — all are workable starting points.",
      },
      {
        step: "Design and mock-up",
        text: "We prepare a production-ready design and send a mock-up for your approval.",
      },
      {
        step: "Approve and produce",
        text: "Once approved, your design is produced for the full order with names and numbers applied.",
      },
    ],
    examples: [
      "A club sends a sketch of an anniversary kit and gets a full squad order",
      "A tournament organizer designs a commemorative shirt for all participants",
      "A dealer submits client artwork for a seasonal teamwear collection",
    ],
    sportExamples: [
      {
        sport: "Basketball",
        href: "/basketball/team-jerseys",
        text: "A full-graphic kit built from a club sketch.",
      },
      {
        sport: "Soccer",
        href: "/soccer/team-jerseys",
        text: "A commemorative shirt designed from a reference kit.",
      },
      {
        sport: "Running",
        href: "/running/team-sets",
        text: "Club artwork applied across a matching running set.",
      },
      {
        sport: "Track & Field",
        href: "/track-field/team-jerseys",
        text: "A racing top in school colors with bib space planned in.",
      },
    ],
    faqs: [
      {
        q: "We only have a hand-drawn sketch — is that enough?",
        a: "Yes. Sketches and reference photos are normal starting points. We prepare the production-ready artwork and you approve it before production.",
      },
      {
        q: "Can we get a sample before the full order?",
        a: "For full custom designs, a sample piece can be arranged before the squad order — ask for it in your inquiry and we will include the option in the quote.",
      },
      {
        q: "Can we adapt a catalogue style instead of starting from scratch?",
        a: "Yes. Take any catalogue style as the base and tell us what to change — colors, panels or print placement — and we adapt it on the mock-up.",
      },
    ],
  },
];

export const customizationBySlug = new Map(
  customizationOptions.map(
    (option): [string, Customization] => [option.slug, option],
  ),
);
