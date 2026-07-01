export type ContentBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export type Briefing = {
  slug: string;
  title: string;
  excerpt: string;
  category: "Guide" | "News" | "Strategy" | "Safer gambling";
  author: string;
  date: string;
  readingTime: number;
  cover: string;
  featured?: boolean;
  content: ContentBlock[];
};

export const briefings: Briefing[] = [
  {
    slug: "choosing-a-ukgc-casino-checklist",
    title: "Choosing a UKGC casino: a seven-point checklist for 2026",
    excerpt:
      "Licence proof, bonus fine print and game libraries — the essentials to verify before you open any account.",
    category: "Guide",
    author: "Sarah Whitfield",
    date: "2026-06-02",
    readingTime: 7,
    cover: "from-teal-600/25 via-emerald-500/15 to-stone-400/10",
    featured: true,
    content: [
      {
        type: "p",
        text: "Licensed operators share plenty of surface similarities, yet the details that matter — payouts, bonus rules, game depth — vary more than marketing suggests. Use this checklist whether you are signing up for the first time or returning after a pause.",
      },
      { type: "h2", text: "Confirm the UKGC licence" },
      {
        type: "p",
        text: "Every legitimate site serving British players must display an active Gambling Commission licence. That underpins fair outcomes, data handling and access to safer gambling tools. Numbers usually sit in the footer alongside corporate details.",
      },
      { type: "h2", text: "Decode welcome promotions" },
      {
        type: "p",
        text: "Headline figures sell, but conditions determine value. Prioritise wagering multiples, expiry windows and which games count toward clearing an offer.",
      },
      {
        type: "ul",
        items: [
          "Playthrough: how many times must winnings or bonus funds be replayed?",
          "Deadline: when does the offer lapse if requirements are unfinished?",
          "Stake cap: is there a maximum bet while a promotion is active?",
        ],
      },
      { type: "h2", text: "Test speed and reliability" },
      {
        type: "p",
        text: "Menus that respond instantly and games that launch without lag usually reflect solid infrastructure. Leading UK brands maintain consistency on both desktop and mobile data connections.",
      },
      {
        type: "quote",
        text: "Trust is built in the small moments — registration, deposits, gameplay and cash-outs should feel predictable.",
      },
      { type: "h2", text: "Inspect the game roster" },
      {
        type: "p",
        text: "A balanced library from established studios — NetEnt, Play'n GO, Pragmatic Play and peers — signals maturity. Live casino fans should confirm English-speaking tables align with their schedule.",
      },
      {
        type: "p",
        text: "Once fundamentals check out, personal preference takes over: app quality, support channels and loyalty perks. Treat our scoreboard as a starting point and only stake what you can afford to lose.",
      },
    ],
  },
  {
    slug: "wager-free-spins-decoded",
    title: "Wager-free spins: what they promise and what to double-check",
    excerpt:
      "Promotions without playthrough sound straightforward — here is how they work in practice and which clauses still apply.",
    category: "Guide",
    author: "Marcus Cole",
    date: "2026-05-22",
    readingTime: 5,
    cover: "from-amber-600/20 via-orange-500/10 to-yellow-600/10",
    featured: true,
    content: [
      {
        type: "p",
        text: "Wager-free spins attract players because winnings can often move to withdrawable balance faster. Even so, restrictions remain — reading them avoids disappointment.",
      },
      { type: "h2", text: "Defining 'wager-free'" },
      {
        type: "p",
        text: "Standard spins typically force you to replay winnings several times. Wager-free variants skip that replay step — qualifying spin returns go directly toward cashable funds.",
      },
      { type: "h2", text: "Questions worth asking" },
      {
        type: "ul",
        items: [
          "Which slot title qualifies for the promotion?",
          "Is there a ceiling on withdrawable winnings?",
          "How long before unused spins vanish?",
        ],
      },
      {
        type: "p",
        text: "Absence of playthrough does not always mean absence of caps. Confirm the full rule set before opting in.",
      },
    ],
  },
  {
    slug: "gamstop-enrolment-walkthrough",
    title: "GamStop enrolment: how national self-exclusion works",
    excerpt:
      "When play stops feeling optional, GamStop blocks every participating UKGC operator. Here is the registration flow explained.",
    category: "Safer gambling",
    author: "Editorial team",
    date: "2026-05-14",
    readingTime: 6,
    cover: "from-indigo-600/20 via-blue-500/10 to-violet-500/10",
    content: [
      {
        type: "p",
        text: "Gambling should stay a leisure choice. If it is straining money, relationships or mood, free tools and confidential advice exist without judgement.",
      },
      { type: "h2", text: "What GamStop does" },
      {
        type: "p",
        text: "GamStop is Britain's national self-exclusion register. After enrolment, participating UKGC licensees must refuse your access for the period you select — six months, one year, five years or indefinitely.",
      },
      { type: "h2", text: "How to register" },
      {
        type: "ul",
        items: [
          "Visit gamstop.co.uk and complete the secure form",
          "Choose an exclusion length that matches your needs",
          "Protection applies across all participating operators",
        ],
      },
      {
        type: "quote",
        text: "Seeking help early is a practical step — not an admission of failure.",
      },
      { type: "h2", text: "Further support" },
      {
        type: "p",
        text: "The National Gambling Helpline (0808 8020 133) offers free confidential guidance. You can also set deposit and session limits directly with any UKGC licensee.",
      },
    ],
  },
  {
    slug: "rtp-and-variance-primer",
    title: "RTP and variance: a concise primer for slot players",
    excerpt:
      "Return-to-player percentages and volatility profiles shape session rhythm. Understand both before picking titles.",
    category: "Strategy",
    author: "Marcus Cole",
    date: "2026-05-06",
    readingTime: 6,
    cover: "from-purple-600/20 via-violet-500/10 to-fuchsia-500/10",
    content: [
      {
        type: "p",
        text: "RTP and variance appear in almost every slot conversation. Grasping the pair helps you align games with budget and temperament.",
      },
      { type: "h2", text: "RTP in everyday language" },
      {
        type: "p",
        text: "Return to Player describes the long-run share returned across all wagers. A 96% RTP implies £96 back per £100 staked over millions of rounds — not a promise for any single sitting.",
      },
      { type: "h2", text: "Variance in everyday language" },
      {
        type: "p",
        text: "Variance captures payout rhythm. Low variance delivers frequent modest wins; high variance stretches quiet spells but allows sharper peaks.",
      },
      {
        type: "ul",
        items: [
          "Low variance: steadier flow, suited to longer sessions",
          "Medium variance: middle ground between frequency and size",
          "High variance: wider swings — budget accordingly",
        ],
      },
      {
        type: "p",
        text: "Neither profile is universally superior. Match the game to your goals and set limits before the first spin.",
      },
    ],
  },
  {
    slug: "mobile-casino-benchmarks",
    title: "Mobile casino benchmarks: what good looks like in 2026",
    excerpt:
      "Most British play happens on phones. These signals separate polished handheld experiences from mediocre ones.",
    category: "Guide",
    author: "Sarah Whitfield",
    date: "2026-04-28",
    readingTime: 4,
    cover: "from-cyan-600/20 via-sky-500/10 to-blue-600/10",
    content: [
      {
        type: "p",
        text: "Handheld play is the default, yet quality still swings dramatically between operators.",
      },
      { type: "h2", text: "Benchmarks we watch" },
      {
        type: "ul",
        items: [
          "Games and menus load quickly on mobile data",
          "Safer gambling tools are one tap away",
          "Deposit, bet and session history is easy to find",
        ],
      },
      {
        type: "p",
        text: "Stick to trusted payment methods and enable two-factor authentication where offered. Time and spend limits keep sessions intentional.",
      },
    ],
  },
  {
    slug: "uk-market-outlook-2026",
    title: "UK casino market outlook: themes shaping 2026",
    excerpt:
      "Faster platforms, richer live content and sharper welfare tooling — our read on the year ahead.",
    category: "News",
    author: "Editorial team",
    date: "2026-04-18",
    readingTime: 5,
    cover: "from-rose-600/20 via-orange-500/10 to-amber-500/10",
    content: [
      {
        type: "p",
        text: "The British sector moves quickly. These are the threads our analysts are tracking through 2026.",
      },
      { type: "h2", text: "Performance keeps accelerating" },
      {
        type: "p",
        text: "Operators compete on near-instant onboarding and game launches. Expect lighter pages and smoother progressive web apps.",
      },
      { type: "h2", text: "Welfare tooling matures" },
      {
        type: "p",
        text: "Proactive limit prompts and session analytics are becoming baseline features — driven by regulation and player expectations alike.",
      },
      {
        type: "p",
        text: "We refresh scores regularly so you can spot brands leading on innovation and player protection.",
      },
    ],
  },
];

export const briefingBySlug = (slug: string) => briefings.find((b) => b.slug === slug);

export const featuredBriefings = briefings.filter((b) => b.featured);

export const guideBriefings = briefings.filter(
  (b) => b.category === "Guide" || b.category === "Strategy"
);
