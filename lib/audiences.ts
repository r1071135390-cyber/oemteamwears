export type Audience = {
  slug: string;
  name: string;
  headline: string;
  title: string;
  description: string;
  intro: string[];
  orders: string[];
  why: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
};

export const audiences: Audience[] = [
  {
    slug: "amateur-sports-teams",
    name: "Amateur Sports Teams",
    headline: "Kit for your weekend squad",
    title: "Custom uniforms for amateur sports teams",
    description:
      "Custom match kits, training wear and jackets for amateur football, basketball, volleyball and badminton teams. Small squads welcome, every size covered.",
    intro: [
      "Sunday league, district divisions, workplace leagues — amateur teams play hard and want to look the part without a pro-level budget or a 50-unit minimum.",
      "Pick any style from our catalogue, send us your crest and colors, and we produce a full kit with every player's name and number. Mixed sizes across youth and adult cuts are normal for us, not an exception.",
      "Send your squad list any day of the working week and we come back with a design mock-up and quotation — quotations are answered within one working day, so a weekend league decision can become a Tuesday production order.",
    ],
    orders: [
      "Match jerseys and full kits",
      "Training shirts and bibs",
      "Team jackets and tracksuits",
      "Goalkeeper and coach editions",
      "Player names and numbers on every piece",
    ],
    why: [
      {
        title: "Small squads welcome",
        text: "Order for a squad of 12 or a roster of 20 — mixed sizes, no forced size runs.",
      },
      {
        title: "Kit in catalog styles",
        text: "Choose from 1,400+ ready styles instead of designing from a blank page.",
      },
      {
        title: "Names & numbers included",
        text: "Every player gets their own name and number as part of the same order.",
      },
    ],
    faqs: [
      {
        q: "We only need 12 kits — is that OK?",
        a: "Yes. Amateur and small-team orders are exactly what our catalogue is built for. Send your roster and we confirm quantities per size before production.",
      },
      {
        q: "Can we reorder the same kit next season?",
        a: "Yes. Your style, colors and print setup are kept on file, so a re-order with new player names is quick to arrange.",
      },
    ],
  },
  {
    slug: "schools",
    name: "Schools & Colleges",
    headline: "Uniforms for school teams and PE programs",
    title: "Custom teamwear for schools and colleges",
    description:
      "School team kits, PE apparel and inter-school competition uniforms with your crest and colors. Youth and adult sizes in one order, produced from your roster.",
    intro: [
      "Schools order for many teams at once — varsity squads, house teams, PE classes and staff — usually across a wide age range and both youth and adult sizes.",
      "We produce to your roster, so one order can cover a senior basketball team, a middle-school football squad and staff training shirts, all in your school colors and crest.",
      "Procurement is simple too: one coordinated order with one invoice covers every squad, and the digital mock-up gives teachers and committee members something concrete to approve before a single shirt is produced.",
    ],
    orders: [
      "Inter-school match kits",
      "House and intra-mural team shirts",
      "PE and training apparel",
      "Coach and staff editions",
      "School crest and house colors on every item",
    ],
    why: [
      {
        title: "Youth to adult sizing",
        text: "One supplier for every age group, from junior cuts to adult 4XL.",
      },
      {
        title: "Multiple teams, one order",
        text: "Combine several squads into a single order with one invoice.",
      },
      {
        title: "Mock-up before production",
        text: "Your crest, colors and layout are approved on a digital mock-up first.",
      },
    ],
    faqs: [
      {
        q: "Can different teams order different products together?",
        a: "Yes. Jerseys, shorts, training wear and jackets for multiple school teams can be combined into one coordinated order.",
      },
      {
        q: "Do you support youth sizing?",
        a: "Yes — the catalogue covers youth and adult cuts, and each player's size is produced individually from your roster list.",
      },
    ],
  },
  {
    slug: "sports-academies",
    name: "Sports Academies",
    headline: "Training programs that look professional",
    title: "Custom Apparel for Sports Academies",
    description:
      "Training wear, coach apparel and match kits for football academies, basketball camps and multi-sport training centers — easy to reorder as new students enroll.",
    intro: [
      "Academies and training centers need a consistent look across coaches and students, and they need it again every term as new intakes arrive.",
      "We keep your academy's design setup on file, so re-ordering for a new cohort is a matter of sending an updated roster — the styles, colors and logo placement stay identical.",
      "That also makes budgeting easier: once the academy look is approved, each new term's order is a repeat of a known setup, and quotations come back within one working day of sending the new intake list.",
    ],
    orders: [
      "Student training kits",
      "Coach and staff apparel",
      "Match kits for academy teams",
      "Warm-up jackets and tracksuits",
      "Re-orders for new intakes",
    ],
    why: [
      {
        title: "Repeat-order friendly",
        text: "Your design setup is kept on file — new cohorts reorder in minutes.",
      },
      {
        title: "Coach and student lines",
        text: "Match apparel for students and distinct coach editions from the same catalogue.",
      },
      {
        title: "Consistent branding",
        text: "Colors, crest and print placement stay identical across every re-order.",
      },
    ],
    faqs: [
      {
        q: "Can you handle term-by-term re-orders?",
        a: "Yes. We archive your styles and print setup, so a new-term order only needs an updated size list.",
      },
      {
        q: "We run several sports — can we unify the look?",
        a: "Yes. Apply one academy identity across football, basketball and training ranges, or differentiate per program with the same crest.",
      },
    ],
  },
  {
    slug: "community-sports-leagues",
    name: "Community & Recreational Leagues",
    headline: "One league, one look",
    title: "Custom League Uniforms for Community Sports",
    description:
      "League-wide uniforms for community football, basketball and recreational leagues — multiple teams, one coordinated order, one shipment.",
    intro: [
      "Community leagues order for many teams at once: identical jersey templates, different team colors, and every player's name and number correct.",
      "Send us the team list with rosters and color assignments, and we produce the whole competition in one coordinated run — one order, one shipment, consistent quality across every team.",
      "Color rules, sponsor placements and referee editions are tracked per team inside the same order, so the league administrator approves one mock-up sheet instead of chasing a dozen separate suppliers.",
    ],
    orders: [
      "League-wide jersey templates",
      "Per-team color variations",
      "Referee and official shirts",
      "Training shirts for pre-season",
      "Names and numbers per roster",
    ],
    why: [
      {
        title: "Multi-team coordination",
        text: "Dozens of teams, rosters and colorways handled as one managed order.",
      },
      {
        title: "Consistent quality",
        text: "Same fabric and print quality across every team in the competition.",
      },
      {
        title: "One shipment",
        text: "Consolidated delivery instead of chasing ten separate suppliers.",
      },
    ],
    faqs: [
      {
        q: "Can each team have different colors?",
        a: "Yes. Keep one league template and assign each team its own colorway — we track it per team in the order.",
      },
      {
        q: "We need referee shirts too.",
        a: "Referee and official apparel can be included in the same league order with distinct colors or templates.",
      },
    ],
  },
  {
    slug: "running-clubs",
    name: "Running & Fitness Clubs",
    headline: "Apparel your members will actually wear",
    title: "Custom Apparel for Running Clubs",
    description:
      "Club tees, training tops and jackets for running clubs, cycling groups and fitness communities — lightweight fabrics, member names optional, small minimums.",
    intro: [
      "Running clubs and fitness communities order differently from match teams: lighter fabrics, looser sizing, and apparel that members wear beyond training nights.",
      "Our running and training ranges cover lightweight tees, training tops and club jackets. Add your club logo and optional member names — order sizes flexibly without a fixed roster.",
      "Most clubs collect member sizes over a few training nights and order once; we help structure that size collection and return a mock-up and quotation within one working day of receiving it.",
    ],
    orders: [
      "Club running tees",
      "Training and fitness tops",
      "Club jackets for winter seasons",
      "Event shirts for club races",
      "Optional member name printing",
    ],
    why: [
      {
        title: "Lightweight fabrics",
        text: "Quick-dry styles suited to long runs and gym sessions.",
      },
      {
        title: "Flexible sizing",
        text: "Order size quantities without submitting a per-player roster.",
      },
      {
        title: "Beyond the track",
        text: "Club apparel members are happy to wear on the street, not just at training.",
      },
    ],
    faqs: [
      {
        q: "Can members order individually?",
        a: "Club orders are placed as one batch. Many clubs collect member sizes first and order once — we can help you structure that size collection.",
      },
      {
        q: "Do you print individual member names?",
        a: "Yes, member names can be printed per piece — just send the list with the size each name belongs to.",
      },
    ],
  },
  {
    slug: "tournament-organizers",
    name: "Tournaments & Events",
    headline: "Every team, every volunteer, one supplier",
    title: "Custom apparel for tournaments and sports events",
    description:
      "Event shirts, volunteer apparel and participating-team kits for tournaments, sports days and community games — mixed products delivered on one event timeline.",
    intro: [
      "A tournament needs more than team kits: volunteer shirts, staff apparel, sponsor placements and participating-team jerseys, all arriving before the first whistle.",
      "We consolidate the whole event apparel list into one production run with one deadline — so you coordinate one supplier instead of five, with sponsor graphics applied where needed.",
      "Send the event date with your inquiry and we confirm a production schedule that lands before the first whistle — quotations come back within one working day so planning can start immediately.",
    ],
    orders: [
      "Participating team kits",
      "Volunteer and staff shirts",
      "Sponsor logo placement",
      "Commemorative event tees",
      "Division and category color coding",
    ],
    why: [
      {
        title: "One event timeline",
        text: "All event apparel produced and delivered against a single deadline.",
      },
      {
        title: "Sponsor-ready",
        text: "Sponsor logos and event branding printed as part of the same run.",
      },
      {
        title: "Mixed product range",
        text: "Team kits, tees and staff shirts combined into one coordinated order.",
      },
    ],
    faqs: [
      {
        q: "Our event date is fixed — can you commit to it?",
        a: "Yes. Send us the event date and quantities and we confirm a production schedule that lands before your event.",
      },
      {
        q: "Can we order shirts for volunteers and teams together?",
        a: "Yes — team kits, volunteer shirts and staff apparel are produced as one order with separate color coding per group.",
      },
    ],
  },
  {
    slug: "corporate-sports-teams",
    name: "Corporate Sports Teams",
    headline: "Company teams in company colors",
    title: "Custom Sportswear for Corporate Teams",
    description:
      "Company football and basketball teams, staff sports days and wellness programs — your corporate logo on quality teamwear, ordered per team or per event.",
    intro: [
      "Company teams carry the corporate identity onto the pitch: company logo on the chest, team name across the back, and a look that matches the brand.",
      "Order for one inter-departmental tournament or a year-round company league. Include staff wellness events, and combine everything into one procurement-friendly order.",
      "The approved design setup stays on file, so each season's league, sports day or new-hire team order is a repeat with a new size list — and brand colors are matched from your references before the first mock-up.",
    ],
    orders: [
      "Company team kits",
      "Inter-department tournament shirts",
      "Staff wellness and sports-day tees",
      "Corporate logo and brand colors",
      "Executive vs staff editions if needed",
    ],
    why: [
      {
        title: "Brand-compliant",
        text: "Corporate logo, exact brand colors and clean print placement.",
      },
      {
        title: "Procurement-friendly",
        text: "One order and one invoice — easy to run through company purchasing.",
      },
      {
        title: "Year-round programs",
        text: "Season leagues, annual sports days and new-hire teams from one setup.",
      },
    ],
    faqs: [
      {
        q: "Can you match our exact brand colors?",
        a: "Yes — send your brand color references and we match them in the print and fabric selection.",
      },
      {
        q: "We only do one annual sports day.",
        a: "One-off event orders are welcome. Send the staff size list and we handle the rest.",
      },
    ],
  },
  {
    slug: "gyms-and-fitness-studios",
    name: "Gyms & Fitness Studios",
    headline: "Staff and member apparel that fits your brand",
    title: "Custom apparel for gyms and fitness studios",
    description:
      "Coach apparel, staff uniforms and member merchandise for gyms, CrossFit boxes and fitness studios — branded, durable and easy to reorder.",
    intro: [
      "Gyms and studios need two things: a professional look for coaches and staff on the floor, and branded apparel members actually want to buy and wear.",
      "From the same catalogue we produce staff editions with your logo, coach ranges in your brand colors, and member merch runs for launches, challenges and anniversaries.",
      "Staff apparel and member merch can ship together as one batch — one order, one invoice — and the setup stays on file so the next challenge or anniversary drop is a quick re-order.",
    ],
    orders: [
      "Coach and trainer apparel",
      "Front-desk staff shirts",
      "Member merch drops",
      "Challenge and event shirts",
      "Brand colors and logo placement",
    ],
    why: [
      {
        title: "Staff-ready",
        text: "Durable training fabrics that survive daily floor use and washing.",
      },
      {
        title: "Member merch",
        text: "Produce branded apparel your members will pay for — not just wear.",
      },
      {
        title: "Reorder anytime",
        text: "Staff turnover and new merch drops are simple re-orders from your setup.",
      },
    ],
    faqs: [
      {
        q: "Can we sell the apparel to members?",
        a: "Yes. Many studios order member merch runs alongside staff apparel — we produce both in one batch.",
      },
      {
        q: "Our coaches need different cuts than staff.",
        a: "Choose athletic training cuts for coaches and standard tees for front-desk staff within the same order.",
      },
    ],
  },
  {
    slug: "university-clubs",
    name: "University Clubs & Societies",
    headline: "Club kit for campus life",
    title: "Custom Sportswear for University Clubs",
    description:
      "Sports club kits, society apparel and intramural team shirts for universities — small batches, student budgets, quick turnaround per semester.",
    intro: [
      "University clubs order in small batches on student budgets, often late in the semester and needing delivery before a specific fixture or event.",
      "Pick from catalogue styles at friendly quantities, add your club crest and colors, and get club kit that survives the whole academic year — with re-orders for next year's intake.",
      "Committee handovers cost nothing: the approved design stays on file, so next year's officers send a new size list and receive a mock-up and quotation within one working day.",
    ],
    orders: [
      "Sports club match kits",
      "Intramural team shirts",
      "Society and event apparel",
      "Club crest and colors",
      "Freshers-week merch runs",
    ],
    why: [
      {
        title: "Student-budget quantities",
        text: "Small batches priced for club treasurers, not pro clubs.",
      },
      {
        title: "Semester timing",
        text: "Production schedules that hit fixture dates and freshers week.",
      },
      {
        title: "Handover-friendly",
        text: "Design setup stays on file for next year's committee.",
      },
    ],
    faqs: [
      {
        q: "Our budget is small — what's the minimum?",
        a: "Small club batches are exactly our market. Tell us your headcount and budget and we will suggest styles that fit.",
      },
      {
        q: "The committee changes every year — does that matter?",
        a: "No. Your club's styles and print setup are kept on file, so a new committee can reorder without redoing artwork.",
      },
    ],
  },
];

export const audienceBySlug = new Map(
  audiences.map((audience): [string, Audience] => [audience.slug, audience]),
);

export type AudienceExtra = {
  /** Catalogue ranges to show styles from, with the listing they link to. */
  styles: {
    label: string;
    href: string;
    sportSlug?: string;
    typeSlug?: string;
  }[];
  /** Resource article slugs shown as related guides. */
  articles: string[];
  /** Customization option slugs shown as related options. */
  customization: string[];
  guide: { heading: string; paragraphs: string[] };
  faq: { q: string; a: string };
};

/** Per-audience cross-links and extra editorial content (approved promises only). */
export const audienceExtras: Record<string, AudienceExtra> = {
  "amateur-sports-teams": {
    styles: [
      { label: "Soccer jerseys", href: "/soccer/team-jerseys", sportSlug: "soccer", typeSlug: "team-jerseys" },
      { label: "Basketball uniform sets", href: "/basketball/team-sets", sportSlug: "basketball", typeSlug: "team-sets" },
    ],
    articles: [
      "team-kit-design-ideas-small-clubs",
      "teamwear-moq-explained-10-pieces",
      "how-much-do-custom-team-uniforms-cost",
    ],
    customization: ["custom-player-names-and-numbers", "custom-team-logos"],
    guide: {
      heading: "How a small squad gets a full kit",
      paragraphs: [
        "Start with one style per garment: a jersey or set for match days, a training shirt for practice and a jacket for the bench. Twelve players is enough to clear the 10-piece minimum on each, and every piece can be a different size.",
        "Collect one line per player — name, number, size — and send it with your crest and colors. The mock-up comes back within one working day, and once it is approved the kit goes into production from 15 days.",
      ],
    },
    faq: {
      q: "Do we need a full roster before asking for a quote?",
      a: "No. Send the styles and an approximate headcount for a first quotation; the exact roster is only needed before production starts.",
    },
  },
  schools: {
    styles: [
      { label: "Basketball jerseys", href: "/basketball/team-jerseys", sportSlug: "basketball", typeSlug: "team-jerseys" },
      { label: "Soccer training wear", href: "/soccer/training-wear", sportSlug: "soccer", typeSlug: "training-wear" },
    ],
    articles: [
      "how-to-order-custom-teamwear-school-team",
      "mixed-size-team-orders-youth-adult",
      "team-uniform-size-list-template",
    ],
    customization: ["team-roster-ordering", "custom-team-logos"],
    guide: {
      heading: "Running a school order without the paperwork",
      paragraphs: [
        "Nominate one teacher to send the order: a list of teams, the garment for each and a size list per team. We return one mock-up sheet and one quotation covering every squad, which is usually what a committee needs to approve.",
        "House colors and team colorways are tracked separately within the order, and re-orders for next year only need a new size list because the designs stay on file.",
      ],
    },
    faq: {
      q: "Can PE classes and sports teams share one order?",
      a: "Yes. Training shirts ordered in size quantities for PE can be combined with roster-based match kits in one order and one invoice.",
    },
  },
  "sports-academies": {
    styles: [
      { label: "Soccer training jerseys", href: "/soccer/training-wear", sportSlug: "soccer", typeSlug: "training-wear" },
      { label: "Basketball training jerseys", href: "/basketball/training-wear", sportSlug: "basketball", typeSlug: "training-wear" },
    ],
    articles: [
      "team-training-wear-guide",
      "team-uniform-reorder-new-season",
      "teamwear-moq-explained-10-pieces",
    ],
    customization: ["custom-team-designs", "custom-team-logos"],
    guide: {
      heading: "Standardizing academy training wear",
      paragraphs: [
        "Choose one training design and assign a colorway per age group. Coaches order in the same style with a distinct color so they are recognizable on the pitch, and every piece is made to order so youth and adult sizes mix freely.",
        "When a new cohort arrives, send the updated size tally — the design, colors and logo placement are already on file, and the quotation comes back within one working day.",
      ],
    },
    faq: {
      q: "Can training wear be ordered in size quantities instead of per student?",
      a: "Yes. Academies usually order training wear by size tally and keep roster-based ordering for match kits.",
    },
  },
  "community-sports-leagues": {
    styles: [
      { label: "Basketball jerseys", href: "/basketball/team-jerseys", sportSlug: "basketball", typeSlug: "team-jerseys" },
      { label: "Soccer jerseys", href: "/soccer/team-jerseys", sportSlug: "soccer", typeSlug: "team-jerseys" },
    ],
    articles: [
      "worked-example-20-player-team-order",
      "team-kit-design-ideas-small-clubs",
      "sponsor-logos-artwork-rules",
    ],
    customization: ["custom-team-colors", "custom-team-logos"],
    guide: {
      heading: "Coordinating many teams in one league order",
      paragraphs: [
        "Use one jersey template and give each team its own colorway. Send the team list with rosters and color assignments in one spreadsheet and we produce the whole league as one run, tracking every team separately.",
        "Sponsor and league patches can be applied in the same position on every shirt, and referee or official shirts can be added to the same order.",
      ],
    },
    faq: {
      q: "How far ahead should a league place its order?",
      a: "Send the team list as soon as registrations close. Production runs from 15 days after mock-up approval, and the exact schedule for your league is confirmed in the quotation.",
    },
  },
  "running-clubs": {
    styles: [
      { label: "Running uniform sets", href: "/running/team-sets", sportSlug: "running", typeSlug: "team-sets" },
      { label: "Running teamwear", href: "/running", sportSlug: "running" },
    ],
    articles: [
      "teamwear-moq-explained-10-pieces",
      "team-uniform-size-list-template",
      "team-uniform-reorder-new-season",
    ],
    customization: ["custom-team-logos", "custom-player-names-and-numbers"],
    guide: {
      heading: "Collecting member sizes for a club run",
      paragraphs: [
        "Post a simple size tally at training or in the club group and order once the window closes. Size-quantity ordering means no per-member roster is needed; add names only if members want them.",
        "Send the date of your club race or season start with the inquiry and we confirm a schedule that lands before it.",
      ],
    },
    faq: {
      q: "Can we add our club race artwork?",
      a: "Yes. Event dates, route graphics and sponsor marks can be added to club shirts and are confirmed on a mock-up before production.",
    },
  },
  "tournament-organizers": {
    styles: [
      { label: "Sports t-shirts", href: "/sports-t-shirts", typeSlug: "sports-t-shirts" },
      { label: "Basketball jerseys", href: "/basketball/team-jerseys", sportSlug: "basketball", typeSlug: "team-jerseys" },
    ],
    articles: [
      "teamwear-lead-times-season-deadline",
      "sponsor-logos-artwork-rules",
      "worked-example-20-player-team-order",
    ],
    customization: ["custom-team-designs", "custom-team-logos"],
    guide: {
      heading: "Building an event apparel timeline",
      paragraphs: [
        "Work backwards from the event date. Allow time for mock-up approval, payment and production — from 15 days — plus shipping, and send the team list as soon as entries close.",
        "Group the order by purpose: team kits, volunteer shirts, staff polos and commemorative tees. Each group gets its own colorway and print, produced as one run against one deadline.",
      ],
    },
    faq: {
      q: "Can sponsors from different brands share one shirt?",
      a: "Yes. Multiple sponsor logos can be placed in one layout — send the files and the size hierarchy you want and we show it on the mock-up.",
    },
  },
  "corporate-sports-teams": {
    styles: [
      { label: "Soccer jerseys", href: "/soccer/team-jerseys", sportSlug: "soccer", typeSlug: "team-jerseys" },
      { label: "Team polos", href: "/team-polos", typeSlug: "team-polos" },
    ],
    articles: [
      "sponsor-logos-artwork-rules",
      "how-much-do-custom-team-uniforms-cost",
      "team-uniform-reorder-new-season",
    ],
    customization: ["custom-team-colors", "custom-team-logos"],
    guide: {
      heading: "Getting company colors and logos right",
      paragraphs: [
        "Send brand color references and the logo file you use for print. We apply them to the chosen style and return a mock-up within one working day for your marketing or brand team to approve.",
        "Once approved, the setup stays on file, so the next department team or sports day repeats it with a new size list.",
      ],
    },
    faq: {
      q: "Can one order mix match kits and staff polos?",
      a: "Yes. Match jerseys, training wear and staff polos can be combined in one order with the same logo setup.",
    },
  },
  "gyms-and-fitness-studios": {
    styles: [
      { label: "Sports t-shirts", href: "/sports-t-shirts", typeSlug: "sports-t-shirts" },
      { label: "Training wear", href: "/training-wear", typeSlug: "training-wear" },
      { label: "Casual sportswear", href: "/sportswear", typeSlug: "hoodies-sweatshirts" },
    ],
    articles: [
      "team-training-wear-guide",
      "team-uniform-reorder-new-season",
      "teamwear-moq-explained-10-pieces",
    ],
    customization: ["custom-team-logos", "custom-team-colors"],
    guide: {
      heading: "Staff uniforms and member merch from one catalogue",
      paragraphs: [
        "Pick a staff style — tee or training top — in your brand colors and order per staff roster. Member merch runs use the same logo setup in a different garment, ordered in size quantities.",
        "Because the design is on file, a new challenge or anniversary drop is a quick re-order with a fresh size tally.",
      ],
    },
    faq: {
      q: "What is the smallest merch run we can do?",
      a: "Orders start from 10 pieces per style, so a small first drop for members is possible.",
    },
  },
  "university-clubs": {
    styles: [
      { label: "Basketball jerseys", href: "/basketball/team-jerseys", sportSlug: "basketball", typeSlug: "team-jerseys" },
      { label: "Hoodies & sweatshirts", href: "/hoodies-sweatshirts", typeSlug: "hoodies-sweatshirts" },
    ],
    articles: [
      "team-kit-design-ideas-small-clubs",
      "teamwear-moq-explained-10-pieces",
      "team-uniform-reorder-new-season",
    ],
    customization: ["custom-team-designs", "custom-team-logos"],
    guide: {
      heading: "Ordering club kit on a student budget",
      paragraphs: [
        "Choose catalogue styles rather than a fully custom design and order only what members have paid for — from 10 pieces per style. Mixed sizes are standard, so one order covers the whole squad.",
        "Hand the style references to the next committee: the design stays on file, so a re-order is a new size list rather than a new design round.",
      ],
    },
    faq: {
      q: "Can non-sport societies order too?",
      a: "Yes. Society hoodies, event tees and staff shirts use the same catalogue and ordering process as club kit.",
    },
  },
};
