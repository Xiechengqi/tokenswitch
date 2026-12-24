import type { Locale } from "./types";

export type Dict = (typeof dict)[Locale];

const dict = {
  en: {
    brand: "TokenSwitch",
    tagline: "The network for sharing idle AI tokens",
    nav: {
      network: "Network",
      modelHub: "Model Hub",
      markets: "Markets",
      earn: "Earn",
      docs: "Docs",
      getStarted: "Start sharing",
      github: "GitHub",
      telegram: "Telegram",
      x: "X",
    },
    hero: {
      title: "Share your idle AI tokens",
      metaDescription:
        "Share unused AI subscription and API capacity through TokenSwitch. Your client and upstream credentials stay on your Linux node; routers verify, meter and settle.",
      linuxNote: "The client needs a Linux host (amd64 or arm64).",
      ctaJoin: "Share idle tokens",
      ctaMarkets: "Browse markets",
    },
    slideDetails: {
      moreLabel: "How it works, in detail",
      map: "Every region on the map is a single tokenswitch-router process. It holds the reverse SSH tunnels that provider clients dial out to, verifies request signatures and injects the identity context the client trusts. Upstream provider credentials stay on the machine running tokenswitch-client, so a compromised region cannot replay a subscription. The 24h figures are pure aggregates from each listed region's public usage endpoint — including community-maintained routers — with no email, share or amount exposed.",
      install: "Setup needs only a region and the owner email of your router account. The email binds the node for share access and market earnings. New installations open through the router console by default, so no local Web UI password is embedded in the command. Once running, add provider accounts, create or bind a share, and call it through the router share URL or the region's unified model endpoint.",
      how: "Token Market charges per request. Share Market rents seats and Client Market leases workspaces. Each region keeps its own USD balance.",
    },
    atlas: {
      heroEyebrow: "Idle AI token network",
      eyebrow: "Live network atlas",
      consumer: "Consumer",
      market: "Market",
      router: "Router",
      provider: "Provider client",
      tunnel: "SSH reverse tunnel",
      regions: "Regions",
      listings: "Market listings",
      installTitle: "Install the client",
      installHint: "Pick a region and copy one command.",
      installToggle: "Customize install command",
      proofKeys: "Keys stay on provider nodes",
      proofMetered: "Routers meter and settle usage",
      proofLive: "Regions expose live status",
    },
    visuals: {
      installAlt: "Illustration of installing tokenswitch-client: a compact Linux home server whose front panel glows with the embedded Web UI dashboard, three golden provider keys stored inside an open bay, a software package descending into the machine along the one-line install path, and a secure tunnel cable leaving upward toward a regional router",
      routeAlt: "Illustration of how TokenSwitch routes traffic: a consumer laptop sends signed API requests along a road through a regional router gate bearing a verification seal and a metering gauge, then through a reverse SSH tunnel that the provider node itself dialed out to the router, into the provider house where the golden API key remains locked inside, while upstream AI providers answer from a cloud above",
      ecosystemAlt: "Illustration of the client and router connected to Share Market and Client Market",
      settlementAlt: "Illustration of buyer prepayment, delivery confirmation, a seven-day hold and balance credit",
      securityAlt: "Illustration of provider keys remaining inside a protected local node",
    },
    install: {
      badge: "install",
      providersCaption: "Works with the subscriptions already supported",
      linuxNote: "One-line install on Linux (amd64 / arm64).",
      region: "Region",
      email: "Owner email",
      emailPlaceholder: "you@example.com",
      consoleHint: "Use the email of your router account. After install, open the Client from the router console — no install-time Web UI password is needed.",
      copy: "Copy install command",
      copied: "Copied",
      pasteHint: "Paste and run it on your Linux server.",
      unavailable: "This region is currently unreachable. Pick another region to install.",
      incomplete: "Enter the owner email to build the command.",
      copyFailed: "Couldn't copy — select the command above and copy it by hand.",
      moreWays: "More install options",
    },
    stats: {
      regions: "Regions",
      servers: "Servers",
      connections: "Connections",
      shares: "Shares",
      live: "Live",
      snapshot: "Snapshot",
      explore: "Explore the network",
    },
    usage: {
      title: "24h token usage",
      subtitle:
        "Tokens routed across the network in the last 24 hours, summed from every listed router's public usage feed.",
      total: "Total tokens",
      input: "Input",
      output: "Output",
      cache: "Cache",
      showModels: (n: number) => (n === 1 ? "Show 1 model" : `Show ${n} models`),
      hideModels: "Hide models",
      otherModels: (n: number) => (n === 1 ? "1 other model" : `${n} other models`),
      noData: "no data",
      partial: (reporting: number, total: number) =>
        `${reporting} of ${total} regions reporting — the total below is a floor. Not reporting:`,
    },
    ecosystem: {
      title: "Two programs, three ways to share",
      subtitle:
        "Client holds upstream credentials. Router manages metered calls, rentals and payments.",
      programsLabel: "Core programs",
      marketsLabel: "Built into every router",
      client: {
        title: "Client",
        desc: "tokenswitch-client — local Linux runtime and Web UI.",
        cta: "Install",
      },
      router: {
        title: "Router",
        desc: "tokenswitch-router — access, metering, settlement and balance.",
        cta: "Network",
      },
      shareMarket: {
        title: "Share Market",
        desc: "Idle token capacity, rented by seat.",
        cta: "Browse listings",
      },
      clientMarket: {
        title: "Client Market",
        desc: "Online Client workspaces, leased monthly with exit IP.",
        cta: "Browse Clients",
      },
    },
    howItWorks: {
      title: "How the network works",
      subtitle:
        "Router handles requests and billing. Upstream credentials stay on the seller’s Client.",
      steps: [
        {
          bold: "Share.",
          text: "Sell spare capacity by the token or rent out seats.",
        },
        {
          bold: "Route.",
          text: "The router accepts and meters public traffic.",
        },
        {
          bold: "Earn.",
          text: "Confirmed usage becomes platform balance.",
        },
      ],
      labels: {
        tunnel: "SSH tunnel",
        request: "API request",
        response: "Response",
      },
      nodes: {
        client: "client",
        clientCap: "your provider node",
        router: "router",
        routerCap: "global edge",
        market: "market",
        marketCap: "router module",
        consumer: "consumer",
        consumerCap: "anywhere",
      },
    },
    earn: {
      title: "How provider earnings are settled",
      subtitle:
        "Buyers pay from their regional balance. The seller earns a share of settled payments.",
      flow: ["Wallet payment", "Confirmed delivery", "7-day hold", "Credited to balance"],
      breakdown:
        "After the 7-day hold, earnings minus the region fee enter your balance. Spend it, send it by email, or issue vouchers; external withdrawal is not supported.",
      cta: "Start sharing",
    },
    map: {
      title: "Live network",
      subtitle: "Click a region node to explore the network. Each region runs a single tokenswitch-router that verifies request signatures and meters traffic — provider keys never leave the client node.",
      clients: (n: number) => (n === 1 ? "1 client" : `${n} clients`),
      legendServer: "Router",
      legendClient: "Provider (by country)",
    },
    network: {
      title: "Network",
      h1: "The TokenSwitch network",
      community: "Community-maintained",
      subtitle: "Real-time edge nodes where provider tunnels connect and shares go live.",
      explainer: {
        title: "What a TokenSwitch region actually is",
        items: [
          {
            title: "One router per region",
            desc: "Each region runs a single tokenswitch-router process. It terminates the public subdomain, holds the reverse SSH tunnels that provider clients dial out to, verifies the signature on every request, and injects the identity context the client trusts. There is no central control plane above it.",
          },
          {
            title: "Providers keep the credentials",
            desc: "Your upstream provider credentials never leave the machine running tokenswitch-client. The router forwards protocol traffic through the tunnel and stores no upstream API key in plaintext, so a compromised region cannot replay your subscription.",
          },
          {
            title: "Usage is public, identities are not",
            desc: "The 24h figures above come from each region's public usage endpoint and are pure aggregates: totals, the input/output/cache split, per-model rows, and active share and client counts. No email, share, account or amount is exposed.",
          },
        ],
      },
      healthy: "Healthy",
      down: "Down",
      latency: "Latency",
      clients: "Clients online",
      dashboard: "Dashboard",
      clientMarket: "Client Market",
      shareMarket: "Share Market",
      tokens24h: "24h tokens",
      selfHost: "Run your own region",
      selfHostDesc: "Deploy tokenswitch-router on your own domain and join the open network.",
      selfHostCta: "Router deploy docs",
      loading: "Loading regions…",
    },
    download: {
      howtoSteps: [
        { name: "Choose a region", text: "Pick the regional router closest to your host on the network page; each region is an independent tokenswitch-router." },
        { name: "Use your router account email", text: "The owner email binds the installation to your router account for share access and market earnings. Sign in to that router with the same email before or after installing." },
        { name: "Run the install command", text: "Execute the generated curl command on your Linux host (amd64 or arm64) as root. The command carries only the router URL and owner email; no Web UI password is embedded." },
        { name: "Open the Client from the router console", text: "New installations sign in through the router console by default. Add provider accounts there, create or bind a share, and call it through the router share URL or the region's unified model endpoint." },
      ],
      title: "Install the client",
      h1: "Install the TokenSwitch client",
      explainer: {
        title: "Before you install",
        items: [
          { title: "Linux only, amd64 or arm64", desc: "tokenswitch-client is a single Rust binary with an embedded management Web UI. It runs on a VPS, a NAS or a spare box at home. Desktop builds are discontinued — there is nothing to install on macOS or Windows." },
          { title: "What setup asks for", desc: "Only the router URL and your owner email are needed for the standard install. The email binds the node to your router account. New installations use router-console sign-in by default; a separate local password is optional advanced configuration, not something this website collects." },
          { title: "Once it is running", desc: "Open the Client through the router console, add provider accounts, and create or bind a share. Inference uses the router share URL or the region's unified model endpoint. The local port 15721 is the management/control surface, not a public inference reverse proxy." },
        ],
      },
      subtitle: "The TokenSwitch client is tokenswitch-client — a Linux provider runtime managed through the router console and its embedded Web UI. Desktop builds are discontinued.",
      scriptTitle: "Recommended: one-line install",
      scriptDesc: "Use the homepage install card, or sign in to your region router and copy the same router-guided command from its Clients page.",
      goInstall: "Open install card",
      binaryTitle: "Linux binary",
      binaryDesc: "Download the amd64 or arm64 binary and its SHA-256 checksum from GitHub Releases for manual upgrades, offline installation or advanced OpenRC/Alpine deployment.",
      version: "Version",
      downloadBtn: "Download",
      allReleases: "All releases on GitHub",
      afterDownload: "What next?",
      paths: [
        { title: "Personal use", desc: "Create a private share and call it through its router share URL or the region's unified model endpoint." },
        { title: "Share with friends", desc: "Free or private shares via email whitelist; inference still enters through the router." },
        { title: "Monetize", desc: "Sell by usage on Token Market, offer Share seats or lease an online Client.", href: "earn" },
      ],
    },
    earnPage: {
      title: "Turn idle AI tokens into income",
      h1: "Turn idle AI tokens into income with TokenSwitch",
      subtitle: "Sell spare capacity during the hours you choose, offer monthly seats, or lease an online Client workspace.",
      compareTitle: "Compare selling options",
      sellingGuide: "How to list a Share and set selling hours (Chinese)",
      shareMarket: "Share Market",
      clientMarket: "Client Market",
      rows: {
        sell: {
          label: "What you offer",
          token: "Text model calls through an eligible Share",
          share: "Access to token capacity allocated from your share",
          client: "Your online Client, with its exit IP and region",
        },
        billing: {
          label: "Billing",
          token: "Per request at the Router’s rate for that model and source",
          share: "Monthly seat price, prepaid from the buyer's balance",
          client: "Free, or a monthly price prepaid from the buyer's balance",
        },
        payout: {
          label: "Payout",
          token: "Net receipts after 7 days, subject to any holds",
          share: "Delivered service credits your balance after 7 days",
          client: "Same: credited to your balance after 7 days",
        },
        fee: {
          label: "Platform fee",
          token: "Local fee on the amount collected",
          share: "The region's service fee (10% by default)",
          client: "The region's service fee (10% by default)",
        },
        fit: {
          label: "Best for",
          token: "Off-hours or capacity about to reset",
          share: "You have supported provider token capacity to spare",
          client: "You keep a Client online with a good exit IP",
        },
      },
      steps: {
        title: "Get started in four steps",
        items: [
          "Install the client (tokenswitch-client) on a Linux host.",
          "Open the Client URL, sign in with the owner email and confirm your provider permits resale.",
          "For metered sales, create a private Share. In Token Market, choose Sell and set hours, limits and expiry. For rentals, list a seat or an online Client in its own market.",
          "Track sales under Token Market → My usage → Earnings. Check rental income in Provider settings.",
        ],
      },
    },
    marketsPage: {
      title: "Markets",
      h1: "TokenSwitch markets",
      subtitle: "Pay per request, rent a Share seat or lease a Client workspace. Catalogs and USD balances are separate across regions.",
      tokenTitle: "Token Market",
      tokenDesc: "Choose a model and source. A web trial is a paid request. For HTTP Responses text calls, create a dedicated key and set a price cap.",
      tokenGuide: "Getting started",
      tokenApi: "API keys",
      tokenBilling: "Billing and disputes",
      guideLanguage: "Guides in Chinese",
      availability: "Token Market links appear for regions where we could verify the catalog. Check current prices and availability on the Router.",
      admissionGuide: "Router owner guide (Chinese)",
      explainer: {
        title: "Before you pay",
        items: [
          {
            title: "How much does a request cost?",
            desc: "Have at least $0.10 available. The Router reserves that amount and settles against actual input, output and cache usage. The final cost can be higher or lower.",
          },
          {
            title: "Who handles your data?",
            desc: "Token Market sends content to a seller’s Client. Verified means this Router’s owner reviewed the source. The model vendor has not certified it. Keep secrets and personal data out of prompts.",
          },
          {
            title: "One wallet per region",
            desc: "Pay for metered calls and rentals from the same balance. Use local top-up options or redeem a voucher. You can spend, transfer by email or issue vouchers within the region. External withdrawal is unavailable.",
          },
        ],
      },
      shareTitle: "Share Market",
      shareDesc:
        "Rent a seat on a specific Share. Compare monthly rent, usage allowance, concurrency and optional trial terms.",
      clientTitle: "Client Market",
      clientDesc:
        "Lease a running Client and its exit IP. Bring your own accounts to an isolated workspace. The seller retains control of the host OS.",
      pickRegion: "Pick a region",
      open: "Open",
      stats: {
        onlineShares: "Online shares",
        listings: "Share Market listings",
      },
    },
    modelHubPage: {
      title: "Model Hub",
      h1: "One regional model endpoint, routed across your shares",
      intro: "Model Hub is the router's unified Claude-, Codex- and Gemini-compatible API entrance at api.<region-domain>. Your own routing table decides which share answers each requested model.",
      sections: [
        { h: "Exact routes and wildcards", body: "Map an exact app and requested model to a share queue, or use the explicit wildcard route as a fallback. TokenSwitch does not rewrite model names and does not invent a default share." },
        { h: "Failover without changing trust", body: "A route can hold one preferred share and up to five backups. Offline or circuit-broken targets are skipped according to the routing rules, while authorization, metering, quota and market accounting still belong to the selected share." },
        { h: "Agent-aware routing", body: "Router can distinguish supported agent clients by path, header or fingerprint and apply agent-specific route layers. Compatibility remains evidence-based and is shown in share and checkout views." },
        { h: "How to start", body: "Rent or obtain access to a share, sign in to the regional router, configure the model route in Clients / Model Hub, then call the unified endpoint with your router user API token. Direct share URLs remain available when you want a single fixed share." },
      ],
    },
    securityPage: {
      title: "Trust center",
      subtitle: "How TokenSwitch protects providers, consumers, and platform boundaries.",
      h1: "Trust center",
      intro: "The exact security boundary: what stays on a provider node, what a router can see, and what isolation a Client Market workspace does — and does not — provide.",
      sections: [
        { h: "Provider credential boundary", body: "Upstream provider credentials are added to tokenswitch-client and stay on the machine that runs it. Routers synchronize share metadata, subdomains, authorization lists and metering facts, not upstream API keys." },
        { h: "Consumer boundary", body: "Use a Router user token for Share or Model Hub. Token Market has a separate key that can spend your balance. Restrict its sources, models, price and budget. Sellers process request content and may retain it." },
        { h: "Client Market is not root hosting", body: "Client Market leases an online Client capability and an isolated workspace, not a VPS, root shell or physical machine. During a lease the seller is locked out of that Client capability, but the seller still controls the host operating system and root account. Do not treat workspace isolation as a hardware or root-level trust boundary." },
        { h: "Abuse prevention and moderation", body: "Routers may enforce request-moderation rules before forwarding clearly violating requests. Public market signals show aggregate violation counts, not request bodies. Evidence handling and retention are limited by router policy; see the privacy page for the data boundary." },
        { h: "Platform balance boundary", body: "Each Router keeps a separate USD balance. Spend it on metered calls or rentals, send it by email or issue vouchers. External withdrawal is unavailable." },
      ],
      homeSummaries: {
        provider: "Keys stay on the provider node.",
        consumer: "Unconfirmed service returns to the buyer.",
        platform: "Closed balance ledger; no external withdrawal.",
      },
      detailsLabel: "View the full trust boundary",
      provider: {
        title: "Provider",
        items: [
          "Upstream API keys stay on your client node — never sent to a market or to this website.",
          "Shares sync metadata only — the router stores the subdomain and the grant list, not secrets.",
          "Earnings come only from service the buyer paid for and the router saw delivered, and reach your balance automatically.",
        ],
      },
      consumer: {
        title: "Consumer",
        items: [
          "You call the router with your own user API token, scoped to share:invoke.",
          "Paid rentals are prepaid by month from your balance; service the router could not confirm goes back to your balance.",
          "A paid rental needs its first period in your balance before it starts; the trial itself is never charged.",
        ],
      },
      platform: {
        title: "Platform boundary",
        items: [
          "Balances live in a USD double-entry ledger on each router; a mismatch freezes the affected funds instead of rewriting them.",
          "The balance is closed: no cash withdrawal or external refund. It pays for rentals, moves between users by email, or becomes voucher cards.",
          "Router owners can block disallowed requests before they reach a share; listings show each account's 30-day violation count.",
        ],
      },
    },
    aboutPage: {
      title: "About",
      h1: "About TokenSwitch",
      intro: "TokenSwitch is an open network for sharing idle AI capacity. Each region runs its own Router.",
      sections: [
        {
          h: "Why it exists",
          body: "One developer may have capacity left at night while another needs a model for a single task. Token Market lets them trade by usage. Developers who want a regular seat can rent a Share instead.",
        },
        {
          h: "What the project is",
          body: "Two open-source programs run the network. On Linux, tokenswitch-client holds provider credentials and connects via reverse SSH tunnels. The regional tokenswitch-router verifies and meters requests, runs Token Market, Share Market and Client Market, and keeps the wallet ledger.",
        },
        {
          h: "How the network is organized",
          body: "There is no central control plane. Each region is operated independently on its own router, and the official site aggregates only public, anonymous usage figures. The markets are closed-loop: balance can be spent, transferred by email, or issued as vouchers, and external withdrawal is not supported.",
        },
        {
          h: "Open development",
          body: "The website, client, router and documentation are developed in the open on GitHub under the Xiechengqi organization. Issues, region proposals and documentation fixes are welcome in the respective repositories.",
        },
      ],
    },
    contactPage: {
      title: "Contact",
      h1: "Contact",
      intro: "The fastest way to reach the project is the public channel. For code-level issues, open an issue in the matching repository so the conversation stays searchable.",
      sections: [
        {
          h: "Community channels",
          body: "Telegram: t.me/tokenswitchorg — network announcements, region status and user questions. X: @TokenSwitch — release notes and project updates.",
        },
        {
          h: "Code and documentation",
          body: "GitHub: github.com/Xiechengqi/tokenswitch (this website), tokenswitch-client (the Linux provider runtime), tokenswitch-router (regional routing, metering, markets and balance), tokenswitch-docsify (the documentation site). Please file bugs and feature requests as issues in the relevant repository.",
        },
        {
          h: "Region-specific questions",
          body: "Each region is operated independently. For questions about a specific region's payment channels, service fee or uptime, use the contact route published by that region's router — the regional operators, not the main project channels, run their own markets.",
        },
        {
          h: "Security reports",
          body: "If you believe you have found a security issue in the client, router or this website, do not post it publicly. Open a private security advisory on the relevant GitHub repository, or reach the maintainers through the Telegram channel marked for the project.",
        },
      ],
    },
    privacyPage: {
      title: "Privacy",
      h1: "Privacy and data practices",
      intro: "This page describes what the TokenSwitch website and network do with data, in plain language. It reflects the system architecture rather than legal boilerplate.",
      sections: [
        {
          h: "What this website collects",
          body: "tokenswitch.org is a static marketing site. It sets no tracking cookies, runs no analytics beacons, and embeds no third-party advertising scripts. The install command form composes the command locally in your browser; the owner email you type is never transmitted to this website, and the form never asks for a Web UI password.",
        },
        {
          h: "What stays on your own node",
          body: "The Client holds upstream credentials locally. Open the Client URL and sign in to its Router. The installer accepts no password. The Router stores Share metadata and access rules.",
        },
        {
          h: "What routers can see",
          body: "Regional routers meter the traffic they route: request counts, token usage and service health per share, tied to router accounts identified by email. This metering is what billing and settlement are computed from. The 24-hour figures published on this site are pure aggregates of those public usage endpoints — no emails, share identities or amounts are exposed.",
        },
        {
          h: "Market and balance data",
          body: "Your regional Router records metered orders, rentals and wallet movements. Token Market sends the request body to the seller’s Client, which may retain it. Keep passwords, personal data and confidential code out of requests.",
        },
        {
          h: "Questions",
          body: "For data questions about a specific region, contact that region's operator. For the website itself, use the channels on the contact page.",
        },
      ],
    },
    faqPage: {
      title: "FAQ",
      h1: "TokenSwitch FAQ",
      description: "How to choose a market, limit API spending, sell by usage and check source reviews and settlement.",
      items: [
        {
          q: "What is TokenSwitch?",
          a: "TokenSwitch connects buyers and sellers of spare AI capacity. Use Token Market for metered model calls, Share Market for seats and Client Market for online workspaces.",
        },
        {
          q: "How do I control Token Market spending?",
          a: "A web trial charges your wallet for the selected offer. For API calls, limit the key to selected sources and models and set a maximum multiplier and budget. All includes future sources, including Verified ones. If a cheaper source is unavailable, the Router may use a higher price within your limit.",
        },
        {
          q: "What does Verified mean?",
          a: "The local Router owner reviewed that Share for specific models. Open the badge to see the scope. This local review carries no certification from the model vendor.",
        },
        {
          q: "Can I sell only at night?",
          a: "Yes. Check that resale is permitted. Authorize the market address on a private Share or use Sell in Token Market. Set hours and limits before confirming. Standard sources can join when the Router accepts that model and source. Custom Responses sources require individual review.",
        },
        {
          q: "How is this different from buying a resale API key?",
          a: "Upstream credentials stay on the seller’s machine. The Router issues a user token for Share access. For paid Responses calls, Token Market issues a separate tm_live_… key that can spend your wallet balance.",
        },
        {
          q: "How is this different from account top-up or sharing services?",
          a: "Buy access to a model or a seat with your own Router account. The seller keeps the upstream login and your payment stays on the regional ledger.",
        },
        {
          q: "How is this different from official Claude / Codex APIs?",
          a: "Consumers buy routed access to idle token capacity shared by a provider. Providers keep their accounts and keys on their own node; the network handles routing, metering and billing.",
        },
        {
          q: "Which providers are supported?",
          a: "Client supports Claude, Codex and Gemini protocols and additional provider presets. Token Market supports standard-tier HTTP Responses text calls. Check the local catalog for eligible models and sources.",
        },
        {
          q: "Can I get banned for sharing?",
          a: "You are responsible for complying with upstream provider terms. TokenSwitch routes traffic but does not bypass provider policies.",
        },
        {
          q: "What is a free share?",
          a: "A Share with freeAccess accepts eligible signed-in Router users. It cannot sell seats or accept Token Market orders while public.",
        },
        {
          q: "How does the money actually reach me?",
          a: "Buyers pay from their platform balance on the router. Seven days after the service is delivered, your earnings minus the region's service fee are credited to your own balance automatically. There is no external withdrawal: spend the balance, send it to another user by email, or issue voucher cards and sell them on the voucher market.",
        },
        {
          q: "How does Share Market work?",
          a: "A listing can offer up to 20 seats, each with its own monthly price, usage cap and concurrency limit. There is no formation window. A paid seat usually starts with a free trial (12 hours by default); after that the month is charged to your balance.",
        },
        {
          q: "How do I top up my balance?",
          a: "If the region has top-ups open, pay through one of its channels, such as DujiaoPay or Binance Pay. You can also buy a voucher card from another user on the voucher market and redeem it. Voucher buyers pay the seller offline; the router only hands over the card.",
        },
        {
          q: "What is the client vs TokenSwitch?",
          a: "TokenSwitch is the network/ecosystem brand. The provider client runtime is tokenswitch-client (the desktop client is discontinued).",
        },
        {
          q: "Do I need a public IP?",
          a: "No. The client uses SSH reverse tunnels to connect to routers.",
        },
        {
          q: "Can I self-host a router?",
          a: "Yes. Deploy tokenswitch-router on your own domain. See the docs for DNS, TLS and client onboarding.",
        },
        {
          q: "Where is live network data from?",
          a: "The site loads a baked snapshot at build time and refreshes from public router endpoints and the Singapore and US discovery directories when available.",
        },
      ],
    },
    footer: {
      copyright: "© 2026 TokenSwitch",
      components: "Components",
      regions: "Regions",
      security: "Security",
      faq: "FAQ",
      telegram: "Telegram",
      x: "X",
      clientRepo: "tokenswitch-client (client)",
      about: "About",
      contact: "Contact",
      privacy: "Privacy",
      aiResources: "For AI agents",
    },
    lang: { en: "EN", zh: "中文", ja: "日本語" },
    notFound: { title: "Page not found", back: "Back home" },
    a11y: {
      skipToContent: "Skip to content",
      menu: "Open menu",
      closeMenu: "Close menu",
      backToTop: "Back to top",
      language: "Language",
    },
    validator: {
      title: "Agent compatibility",
      description: "See how each agent and provider pair performed in basic chat, tool use and multi-turn conversations.",
      open: "View test results",
      alt: "Agent and provider compatibility matrix",
      scroll: "Scroll sideways to see all providers.",
    },
    slideNav: {
      label: "Slide navigation",
      validator: "Compatibility",
      overview: "Overview",
      network: "Live network",
      install: "Install",
      how: "How it works",
      ecosystem: "Ecosystem",
      settlement: "Settlement",
      trust: "Trust",
    },
  },
  zh: {
    brand: "TokenSwitch",
    tagline: "闲置 AI Token 的共享网络",
    nav: {
      network: "网络",
      modelHub: "模型入口",
      markets: "市场",
      earn: "变现",
      docs: "文档",
      getStarted: "开始分享",
      github: "GitHub",
      telegram: "Telegram",
      x: "X",
    },
    hero: {
      title: "共享你的闲置 AI Token",
      metaDescription:
        "共享各类 AI 订阅与 API 中闲置的 Token 能力。客户端和上游凭证留在你的 Linux 节点，Router 负责接入、计量与结算。",
      linuxNote: "客户端需要一台 Linux 主机（amd64 或 arm64）。",
      ctaJoin: "分享闲置 Token",
      ctaMarkets: "浏览市场",
    },
    slideDetails: {
      moreLabel: "展开实现细节",
      map: "地图上的每个区域运行一个独立的 tokenswitch-router 进程。它持有 Provider Client 主动拨出的反向 SSH 隧道，验证请求签名并注入 Client 信任的身份上下文。上游 Provider 凭证留在运行 tokenswitch-client 的机器上，即使区域被攻破也无法重放订阅。24 小时数据来自所有已列出区域（包括社区维护 Router）公开用量接口的纯聚合，不暴露邮箱、Share 或金额。",
      install: "安装只需要选择区域并填写 Router 账户的 Owner 邮箱。邮箱把节点绑定到 Share 接入和市场收益。新安装默认从 Router 控制台打开，因此安装命令不会嵌入本地 Web UI 密码。运行后添加 Provider 账号、创建或绑定 Share，并通过 Router Share URL 或该区域统一模型入口调用。",
      how: "临时用模型，可以在 Token 市场按量付费。长期用同一份额度可以租拼车位，需要在线工作区可以租 Client。各站的钱包独立。",
    },
    atlas: {
      heroEyebrow: "闲置 AI Token 网络",
      eyebrow: "实时网络图谱",
      consumer: "消费者",
      market: "市场",
      router: "Router",
      provider: "Provider Client",
      tunnel: "SSH 反向隧道",
      regions: "区域",
      listings: "市场挂牌",
      installTitle: "安装客户端",
      installHint: "选择区域，复制一条命令。",
      installToggle: "自定义安装命令",
      proofKeys: "密钥留在 Provider 节点",
      proofMetered: "Router 负责计量与结算",
      proofLive: "区域公开实时状态",
    },
    visuals: {
      installAlt: "安装 tokenswitch-client 的插画：一台紧凑型 Linux 家用服务器，前面板亮着嵌入式 Web UI 仪表盘，敞开舱内存放着三把 Provider 金色密钥，软件包沿一行命令的安装路径落入机箱，安全隧道线缆向上引出接往区域 Router",
      routeAlt: "TokenSwitch 流量转发的原理插画：消费者的笔记本发出签名 API 请求，经过带有验证印章和计量仪表的区域 Router 门楼，穿过由 Provider 节点主动向 Router 拨出的反向 SSH 隧道，抵达 Provider 机房——金色 API 密钥始终锁在机房内部，上游 AI 供应商在上方云朵中应答",
      ecosystemAlt: "Client、Router 与 Share Market、Client Market 相互连接的插画",
      settlementAlt: "买家预付、确认交付、7 天结算期和余额入账的插画",
      securityAlt: "Provider 密钥留在受保护本地节点内的插画",
    },
    install: {
      badge: "install",
      providersCaption: "接入已支持的订阅与服务商",
      linuxNote: "Linux（amd64 / arm64）一键安装。",
      region: "区域",
      email: "Owner 邮箱",
      emailPlaceholder: "you@example.com",
      consoleHint: "填写 Router 账户邮箱。安装后从 Router 控制台进入 Client，无需在安装时设置 Web UI 密码。",
      copy: "复制安装命令",
      copied: "已复制",
      pasteHint: "到你的 Linux 服务器上粘贴运行。",
      unavailable: "该区域当前不可达，请换一个区域再安装。",
      incomplete: "填写 Owner 邮箱后即可生成命令。",
      copyFailed: "复制失败 —— 请手动选中上面的命令复制。",
      moreWays: "更多安装方式",
    },
    stats: {
      regions: "区域",
      servers: "节点",
      connections: "连接",
      shares: "在线 Share",
      live: "实时",
      snapshot: "快照",
      explore: "查看网络",
    },
    usage: {
      title: "24 小时 Token 用量",
      subtitle: "过去 24 小时全网路由的 Token 总量，来自每个已收录 Router 的公开用量出口。",
      total: "总 Token",
      input: "输入",
      output: "输出",
      cache: "缓存",
      showModels: (n: number) => `展开 ${n} 个模型`,
      hideModels: "收起模型",
      otherModels: (n: number) => `其余 ${n} 个模型`,
      noData: "无数据",
      partial: (reporting: number, total: number) =>
        `${total} 个区域中有 ${reporting} 个上报，下面的总量是下限。未上报：`,
    },
    ecosystem: {
      title: "两个程序，三种共享方式",
      subtitle:
        "Client 保存上游凭据。Router 管理按量调用、租用与钱包结算。",
      programsLabel: "核心程序",
      marketsLabel: "Router 内建市场",
      client: {
        title: "Client",
        desc: "tokenswitch-client：本地 Linux 运行时与 Web UI。",
        cta: "安装",
      },
      router: {
        title: "Router",
        desc: "tokenswitch-router：接入、计量、结算与平台余额。",
        cta: "网络",
      },
      shareMarket: {
        title: "Share Market",
        desc: "闲置 Token 额度，按席位出租。",
        cta: "浏览挂牌",
      },
      clientMarket: {
        title: "Client Market",
        desc: "在线 Client 连同出口 IP 按月出租。",
        cta: "浏览 Client",
      },
    },
    howItWorks: {
      title: "网络如何运作",
      subtitle:
        "Router 负责转发和计费。上游账号凭据由卖家的 Client 保存。",
      steps: [
        { bold: "分享。", text: "开放闲置额度，按量出售或按席位出租。" },
        { bold: "路由。", text: "Router 接入并计量公网流量。" },
        { bold: "变现。", text: "确认交付的用量进入平台余额。" },
      ],
      labels: {
        tunnel: "SSH 隧道",
        request: "API 请求",
        response: "响应",
      },
      nodes: {
        client: "client",
        clientCap: "你的 Provider 节点",
        router: "router",
        routerCap: "全球边缘",
        market: "market",
        marketCap: "Router 内模块",
        consumer: "消费者",
        consumerCap: "任何地方",
      },
    },
    earn: {
      title: "Provider 收入结算",
      subtitle:
        "买家使用本站余额付款，卖家按实付金额分账。",
      flow: ["钱包支付", "确认交付", "7 天结算期", "计入余额"],
      breakdown:
        "7 天结算期后，扣除区域服务费的收入进入平台余额。余额可消费、转账或制成卡密；不支持提现到外部。",
      cta: "开始分享",
    },
    map: {
      title: "实时网络",
      subtitle: "点击区域节点，进入网络页探索。每个区域运行一个独立的 tokenswitch-router，验证请求签名并计量流量——密钥始终留在 Provider 节点。",
      clients: (n: number) => `${n} 个客户端`,
      legendServer: "Router",
      legendClient: "Provider（按国家聚合）",
    },
    network: {
      title: "网络",
      h1: "TokenSwitch 网络",
      community: "社区维护",
      subtitle: "Provider 隧道接入的全球边缘节点，Share 在此上线。",
      explainer: {
        title: "一个 TokenSwitch Region 到底是什么",
        items: [
          {
            title: "每个 Region 一个 Router",
            desc: "每个 Region 只跑一个 tokenswitch-router 进程：它终结公网子域名、维持 Provider 客户端拨出的 SSH 反向隧道、校验每个请求的签名，并注入客户端信任的身份上下文。它之上没有中心控制面。",
          },
          {
            title: "凭据始终留在 Provider 手里",
            desc: "上游 Provider 凭据永远不离开跑 tokenswitch-client 的那台机器。Router 只通过隧道转发协议流量，不以明文保存任何上游 API key——因此单个 Region 被攻破也无法重放你的订阅。",
          },
          {
            title: "用量公开，身份不公开",
            desc: "上面的 24h 数据来自各 Region 的公开用量接口，是纯聚合量：总量、输入/输出/缓存分项、逐模型明细、活跃 Share 与 Client 数。不含邮箱、Share、账号或金额。",
          },
        ],
      },
      healthy: "正常",
      down: "离线",
      latency: "延迟",
      clients: "在线客户端",
      dashboard: "Dashboard",
      clientMarket: "Client Market",
      shareMarket: "Share Market",
      tokens24h: "24h Token",
      selfHost: "自建 Region",
      selfHostDesc: "在你自己的域名部署 tokenswitch-router，加入开放网络。",
      selfHostCta: "Router 部署文档",
      loading: "加载区域中…",
    },
    download: {
      howtoSteps: [
        { name: "选择区域", text: "在网络页选择离主机最近的区域 Router；每个区域都是独立的 tokenswitch-router。" },
        { name: "使用 Router 账户邮箱", text: "Owner 邮箱把安装绑定到你的 Router 账户，用于 Share 接入和市场收益。安装前后都可用同一邮箱登录该 Router。" },
        { name: "运行安装命令", text: "以 root 在 Linux 主机（amd64 或 arm64）执行生成的 curl 命令。命令只包含 Router 地址和 Owner 邮箱，不嵌入 Web UI 密码。" },
        { name: "从 Router 控制台打开 Client", text: "新安装默认通过 Router 控制台登录。在控制台中添加 Provider 账号、创建或绑定 Share，并通过 Router Share URL 或该区域统一模型入口调用。" },
      ],
      title: "安装客户端",
      h1: "安装 TokenSwitch Client",
      explainer: {
        title: "安装前须知",
        items: [
          { title: "仅支持 Linux amd64 / arm64", desc: "tokenswitch-client 是带嵌入式管理 Web UI 的单个 Rust 二进制，可运行在 VPS、NAS 或家中闲置主机。桌面版已停止维护，macOS 和 Windows 没有可安装版本。" },
          { title: "安装需要什么", desc: "标准安装只需要 Router 地址和 Owner 邮箱。邮箱用于把节点绑定到你的 Router 账户。新安装默认通过 Router 控制台登录；独立本地密码属于高级可选配置，本网站不会收集。" },
          { title: "运行之后", desc: "从 Router 控制台打开 Client，添加 Provider 账号，再创建或绑定 Share。推理请求走 Router Share URL 或该区域统一模型入口；本地 15721 端口是管理/控制面，不是对外推理反代。" },
        ],
      },
      subtitle: "TokenSwitch Client 即 tokenswitch-client——运行在 Linux 上的 Provider runtime，通过 Router 控制台和嵌入式 Web UI 管理。桌面版已停止维护。",
      scriptTitle: "推荐：一行命令安装",
      scriptDesc: "使用首页安装卡，或登录区域 Router 后在其 Clients 页面复制同样的引导安装命令。",
      goInstall: "打开安装卡",
      binaryTitle: "Linux 二进制",
      binaryDesc: "手动升级、离线安装或高级 OpenRC/Alpine 部署时，可从 GitHub Releases 下载 amd64/arm64 二进制及 SHA-256 校验文件。",
      version: "版本",
      downloadBtn: "下载",
      allReleases: "查看 GitHub 全部发布",
      afterDownload: "接下来怎么用？",
      paths: [
        { title: "自己使用", desc: "创建私有 Share，并通过 Router Share URL 或该区域统一模型入口调用。" },
        { title: "分享给朋友", desc: "通过邮箱白名单创建免费或私有 Share；请求仍经 Router 进入。" },
        { title: "变现", desc: "在 Token 市场按量出售，或出租 Share 拼车位和在线 Client。", href: "earn" },
      ],
    },
    earnPage: {
      title: "把闲置 AI Token 变成收入",
      h1: "用 TokenSwitch 把闲置 AI Token 变成收入",
      subtitle: "晚上有闲置额度，可以限定时段按量出售。能持续提供服务，可以出租拼车位或在线 Client 工作区。",
      compareTitle: "选择变现模式",
      sellingGuide: "查看挂售、授权与接单时段指南",
      shareMarket: "Share Market",
      clientMarket: "Client Market",
      rows: {
        sell: {
          label: "提供内容",
          token: "通过符合条件的 Share 提供文本模型调用",
          share: "从你的 Share 中分配出的 Token 使用席位",
          client: "你在线的 Client，连同出口 IP 和地区",
        },
        billing: {
          label: "计费",
          token: "按模型和来源定价，每笔按实际用量结算",
          share: "席位月租，买家用余额预付",
          client: "免费，或按月租金由买家用余额预付",
        },
        payout: {
          label: "收款",
          token: "按实收分账，满 7 天且无冻结等限制时到账",
          share: "已交付服务满 7 天后计入你的余额",
          client: "同样满 7 天后计入你的余额",
        },
        fee: {
          label: "平台服务费",
          token: "按本站费率从实收中扣除",
          share: "本区域设定的服务费（默认 10%）",
          client: "本区域设定的服务费（默认 10%）",
        },
        fit: {
          label: "适合",
          token: "仅夜间空闲，或本周期额度快重置",
          share: "手上有支持的 Provider Token 额度用不满",
          client: "有台 Client 常年在线，出口 IP 不错",
        },
      },
      steps: {
        title: "四步上手",
        items: [
          "在 Linux 主机上安装客户端（tokenswitch-client）。",
          "打开 Client URL，用所有者邮箱登录。出售额度前确认上游允许转售。",
          "按量出售时先建私有 Share，再到「Token 市场 → 挂售」设置时段、限额和期限。出租拼车位或 Client 请到相应市场挂牌。",
          "从「Token 市场 → 我的用量 → 挂售收益」查按量订单。租用收入见 Provider 设置。",
        ],
      },
    },
    marketsPage: {
      title: "市场",
      h1: "TokenSwitch 市场",
      subtitle: "偶尔调用模型可按量付费，长期使用可租拼车位，需要自己的工作区可租在线 Client。各站的供给和美元钱包相互独立。",
      tokenTitle: "Token Market",
      tokenDesc: "按模型和来源选报价，网页体验也按量收费。接入程序时，创建专用 Key，设置来源和限价，调用 Responses 文本接口。",
      tokenGuide: "按量使用",
      tokenApi: "API 接入",
      tokenBilling: "计费与争议",
      guideLanguage: "使用指南",
      availability: "只为已确认有模型目录的区域显示 Token 市场入口。能否接单和实际价格以各站为准。",
      admissionGuide: "站点供给准入与官验指南",
      explainer: {
        title: "付费前先看",
        items: [
          {
            title: "一次请求多少钱",
            desc: "按量下单需要至少 $0.10 可用余额。Router 先暂占这笔钱，再按输入、输出和缓存用量结算。最终费用可能更高或更低。",
          },
          {
            title: "谁处理你的请求",
            desc: "按量请求由卖家的 Client 处理。官验表示本站 Owner 人工核对了来源，模型厂商未对该标志背书。请勿发送密钥或个人隐私。",
          },
          {
            title: "本站共用一个钱包",
            desc: "按量调用和租用共用本站余额。可使用本站开放的渠道充值或兑换卡密。余额可消费、按邮箱转账或发行卡密，不支持外部提现。",
          },
        ],
      },
      shareTitle: "Share Market",
      shareDesc:
        "长期使用同一个 Share。按拼车位比较月租、用量额度、并发上限和可选试用条款。",
      clientTitle: "Client Market",
      clientDesc:
        "租用在线 Client 和出口 IP，在独立工作区添加自己的账号。宿主系统仍由卖家控制。",
      pickRegion: "选择区域",
      open: "打开",
      stats: {
        onlineShares: "在线 Share",
        listings: "拼车挂牌",
      },
    },
    modelHubPage: {
      title: "统一模型入口",
      h1: "一个区域统一入口，按你的规则路由到不同 Share",
      intro: "Model Hub 是 Router 在 api.<区域域名> 提供的 Claude、Codex、Gemini 兼容统一 API 入口。你的路由表决定每个请求模型由哪个 Share 回答。",
      sections: [
        { h: "精确路由与通配路由", body: "可以把精确的 App 和请求模型映射到 Share 队列，也可以用显式 `*` 作为兜底。TokenSwitch 不改写模型名，也不会凭空提供默认 Share。" },
        { h: "不改变信任边界的故障转移", body: "每条路由可有 1 个首选和最多 5 个备选。离线或熔断目标按规则跳过；授权、计量、限额和市场账务仍归属于最终选中的 Share。" },
        { h: "按 Agent 感知路由", body: "Router 可通过路径、请求头或指纹区分受支持的 Agent Client，并应用 Agent 层路由。兼容性仍以验证证据为准，并展示在 Share 与结账视图中。" },
        { h: "如何开始", body: "租用或获得 Share 权限后登录区域 Router，在 Clients / Model Hub 中配置模型路由，然后使用 Router 用户 API Token 调用统一入口。需要固定单一 Share 时仍可使用直连 Share URL。" },
      ],
    },
    securityPage: {
      title: "信任中心",
      subtitle: "TokenSwitch 如何保护 Provider、Consumer 与平台边界。",
      h1: "信任中心",
      intro: "准确说明安全边界：什么留在 Provider 节点、Router 能看到什么，以及 Client Market 工作区隔离能做什么、不能做什么。",
      sections: [
        { h: "Provider 凭证边界", body: "上游 Provider 凭证添加在 tokenswitch-client 中，并留在运行它的机器上。Router 同步的是 Share 元数据、子域、授权列表和计量事实，不是上游 API Key。" },
        { h: "消费者边界", body: "Share 直连和统一模型入口使用 Router 用户 API Token。Token 市场的专用 Key 能动用钱包，建议限定来源、模型、倍率和额度。卖家会处理请求内容，也可能留存。" },
        { h: "Client Market 不是 root 主机租赁", body: "Client Market 出租的是在线 Client 能力和隔离工作区，不是 VPS、root shell 或整台物理机。租约期间卖家不能使用该 Client 能力，但仍控制宿主操作系统和 root 账户。不要把工作区隔离理解为硬件级或 root 级信任边界。" },
        { h: "反滥用与请求审核", body: "Router 可在转发前按规则拦截明显违规请求。公开市场信号展示聚合违规次数，不展示请求正文。证据处理和保留期限受 Router 策略限制，详见隐私页。" },
        { h: "平台余额边界", body: "各 Router 独立记账。本站美元余额可支付按量订单和租用费用，也可转账或发行卡密，不支持外部提现。" },
      ],
      homeSummaries: {
        provider: "密钥留在 Provider 节点。",
        consumer: "无法确认的服务退回买家。",
        platform: "余额封闭记账，不支持外部提现。",
      },
      detailsLabel: "查看完整信任边界",
      provider: {
        title: "Provider",
        items: [
          "上游 API Key 只留在你的客户端节点——不会发给市场或本网站。",
          "Share 仅同步元数据——Router 只存子域和授权名单，不存密钥。",
          "收入只来自买家已付款、且 Router 确认已交付的服务，并自动计入你的余额。",
        ],
      },
      consumer: {
        title: "Consumer",
        items: [
          "用你自己的 Router 用户 API Token 调用，权限范围限定为 share:invoke。",
          "付费租用按月从余额预付；Router 无法确认的服务时间退回你的余额。",
          "付费租用开始前，余额需覆盖首期费用；试用本身不扣费。",
        ],
      },
      platform: {
        title: "平台边界",
        items: [
          "余额记在每个 Router 的美元复式账本里；对账发现异常时冻结相关资金，而不是改账。",
          "余额是封闭的：不能提现，也不能对外退款。它可以租用服务、按邮箱转给其他用户，或制成卡密。",
          "Router Owner 可以在请求到达 Share 之前拦截违规请求；市场挂牌会显示账号近 30 天的违规次数。",
        ],
      },
    },
    aboutPage: {
      title: "关于",
      h1: "关于 TokenSwitch",
      intro: "TokenSwitch 是一个共享闲置 AI 额度的开放网络，每个区域运营自己的 Router。",
      sections: [
        {
          h: "为什么存在",
          body: "有人夜里有空闲额度，有人只想用一个模型完成手头的任务。Token 市场让双方按实际用量交易。经常用同一个 Share 的用户也可以租拼车位。",
        },
        {
          h: "项目构成",
          body: "网络由两个开源程序组成。tokenswitch-client 在 Linux 机器上保存上游凭据并建立 SSH 反向隧道。tokenswitch-router 负责验签、计量、钱包结算，内建 Token Market、Share Market 和 Client Market。",
        },
        {
          h: "网络如何组织",
          body: "没有中心控制面。每个区域由独立的 Router 运营，官网只聚合公开、匿名的用量数字。市场是封闭循环：余额可以消费、按邮箱转账或制成卡密，不支持外部提现。",
        },
        {
          h: "开放开发",
          body: "网站、客户端、Router 与文档都在 GitHub 的 Xiechengqi 组织下开放开发。欢迎在对应仓库提交 issue、区域提案与文档修订。",
        },
      ],
    },
    contactPage: {
      title: "联系",
      h1: "联系方式",
      intro: "联系项目最快的方式是公开频道。代码层面的问题请在对应仓库开 issue，让讨论保持可检索。",
      sections: [
        {
          h: "社区频道",
          body: "Telegram：t.me/tokenswitchorg——网络公告、区域状态与用户问答。X：@TokenSwitch——版本发布与项目动态。",
        },
        {
          h: "代码与文档",
          body: "GitHub：github.com/Xiechengqi/tokenswitch（本网站）、tokenswitch-client（Linux Provider 运行时）、tokenswitch-router（区域路由、计量、市场与余额）、tokenswitch-docsify（文档站）。Bug 与功能请求请提到对应仓库的 issue。",
        },
        {
          h: "区域相关问题",
          body: "每个区域独立运营。关于某个区域的支付渠道、服务费率或可用性的问题，请使用该区域 Router 公布的联系渠道——各区域的市场由运营者自己管理，而非主站频道。",
        },
        {
          h: "安全报告",
          body: "如果你认为自己在客户端、Router 或本站中发现了安全问题，请不要公开披露。请在对应 GitHub 仓库开私密安全 advisory，或通过项目 Telegram 频道联系维护者。",
        },
      ],
    },
    privacyPage: {
      title: "隐私",
      h1: "隐私与数据实践",
      intro: "本页用平实的语言说明 TokenSwitch 网站与网络如何处理数据。它反映的是系统架构事实，而非法律套话。",
      sections: [
        {
          h: "本站收集什么",
          body: "tokenswitch.org 是静态营销站：不设置追踪 cookie、不运行分析探针、不嵌入第三方广告脚本。安装命令表单在你的浏览器本地拼装命令——你输入的 Owner 邮箱不会发送给本网站，表单也不会要求 Web UI 密码。",
        },
        {
          h: "什么留在你自己的节点上",
          body: "上游凭据保存在 Client 所在机器上。打开 Client URL 后在绑定的 Router 登录，安装脚本不接受密码。Router 保存 Share 元数据和授权规则。",
        },
        {
          h: "Router 能看到什么",
          body: "区域 Router 计量经由它路由的流量：每个 Share 的请求数、Token 用量与服务健康度，绑定到以邮箱标识的 Router 账户。计费与结算就由这些计量算出。本站发布的 24 小时数据是这些公开用量接口的纯聚合——不暴露任何邮箱、Share 身份或金额。",
        },
        {
          h: "市场与余额数据",
          body: "所在区域的 Router 记录按量订单、租约和钱包变动。Token 市场把请求正文交给第三方卖家的 Client，卖家可能留存内容。请勿提交密码、个人信息或保密代码。",
        },
        {
          h: "问题咨询",
          body: "关于某个区域的数据问题请联系该区域运营者；关于网站本身，请使用联系页上的渠道。",
        },
      ],
    },
    faqPage: {
      title: "常见问题",
      h1: "TokenSwitch 常见问题",
      description: "了解按量调用、拼车租用、API Key 限价、卖家挂售、官验与钱包结算。",
      items: [
        {
          q: "TokenSwitch 是什么？",
          a: "TokenSwitch 连接有闲置 AI 额度的卖家和需要使用模型的买家。Token Market 按模型用量付费，Share Market 出租拼车位，Client Market 出租在线工作区。",
        },
        {
          q: "怎样控制 Token 市场的花费？",
          a: "网页体验按所选报价从钱包扣费。调用 API 可限定来源和模型、最高价格倍率与额度。「全部」包含未来新增的模型和官验来源。低价来源不可用时，系统可能在限价内选用更贵的来源。",
        },
        {
          q: "官验是谁验的？",
          a: "本站 Router Owner 按 Share 和模型人工核验来源。悬停、聚焦或点按标志查看说明。官验仅代表本站判断，模型厂商未对该标志背书。",
        },
        {
          q: "能只在晚上卖额度吗？",
          a: "可以。先确认上游允许转售，再从「Token 市场 → 挂售」设置接单时段和额度。也可先授权本站市场邮箱。标准组合开放后自动匹配，自定义 Responses 需要逐张核验。",
        },
        {
          q: "和买转售 API Key 有什么区别？",
          a: "上游凭据由卖家自己的 Client 保存。直连 Share 使用 Router 用户 API Token。按量调用 Responses 使用本站签发的 tm_live_… 专用 Key，能从你的钱包扣款。",
        },
        {
          q: "和代充、账号共享服务有什么区别？",
          a: "用自己的 Router 账号购买模型调用或拼车位，卖家保管上游登录信息，费用通过本站钱包结算。",
        },
        {
          q: "和直接用官方 API 有什么区别？",
          a: "消费者购买的是 Provider 共享出的闲置 Token 额度访问权。Provider 在自己的节点持有账号与密钥；网络负责路由、计量和计费。",
        },
        {
          q: "支持哪些 Provider？",
          a: "Client 支持 Claude、Codex 和 Gemini 协议及多种供应商预设。Token 市场目前提供标准档 HTTP Responses 文本调用，模型和来源以本站模型广场为准。",
        },
        {
          q: "分享会被封号吗？",
          a: "你需自行遵守上游服务商条款。TokenSwitch 负责路由，不绕过服务商政策。",
        },
        {
          q: "什么是 Free Share？",
          a: "开启 freeAccess 后，符合访问条件的本站登录用户可免费调用。这张 Share 不能同时挂售拼车位或接 Token 市场新单。",
        },
        {
          q: "钱到底怎么到我手上？",
          a: "买家用 Router 上的平台余额付款。服务交付满 7 天后，扣除本区域平台服务费的收入自动计入你自己的余额。不支持外部提现：余额可以消费、按邮箱转给其他用户，或制成卡密在卡密市场出售。",
        },
        {
          q: "Share Market 使用规则？",
          a: "一个挂牌最多 20 个席位，每个席位有各自的月租、用量上限和并发上限。没有成团窗口。付费席位通常先送免费试用（默认 12 小时），试用结束后当月费用从你的余额扣除。",
        },
        {
          q: "怎么给余额充值？",
          a: "如果本区域开放了充值，可以通过它的渠道付款，如 DujiaoPay 或 Binance Pay。也可以在卡密市场向其他用户买卡密再兑换。卡密由买家线下付款给卖家，Router 只负责交付卡密。",
        },
        {
          q: "客户端和 TokenSwitch 是什么关系？",
          a: "TokenSwitch 是网络/生态品牌。Provider 客户端运行时是 tokenswitch-client（桌面版已停用）。",
        },
        {
          q: "需要公网 IP 吗？",
          a: "不需要。客户端通过 SSH 反向隧道连接 Router。",
        },
        {
          q: "可以自建 Router 吗？",
          a: "可以。在你自己的域名部署 tokenswitch-router，参见文档中的 DNS、TLS 与客户端接入说明。",
        },
        {
          q: "官网的网络数据从哪来？",
          a: "构建时烘焙快照保底；浏览器在可用时从 Router 公共端点及新加坡、美国节点目录刷新。",
        },
      ],
    },
    footer: {
      copyright: "© 2026 TokenSwitch",
      components: "组件",
      regions: "区域",
      security: "安全",
      faq: "FAQ",
      telegram: "Telegram",
      x: "X",
      clientRepo: "tokenswitch-client（客户端）",
      about: "关于",
      contact: "联系",
      privacy: "隐私",
      aiResources: "AI 代理资源",
    },
    lang: { en: "EN", zh: "中文", ja: "日本語" },
    notFound: { title: "页面未找到", back: "返回首页" },
    a11y: {
      skipToContent: "跳到主要内容",
      menu: "打开菜单",
      closeMenu: "关闭菜单",
      backToTop: "回到顶部",
      language: "语言",
    },
    validator: {
      title: "Agent 兼容性实测",
      description: "查看各 Agent 与供应商组合在基础对话、工具调用和多轮续聊中的测试结果。",
      open: "查看测试详情",
      alt: "Agent 与供应商兼容性矩阵",
      scroll: "左右滑动查看全部供应商。",
    },
    slideNav: {
      label: "幻灯片导航",
      validator: "兼容性",
      overview: "概览",
      network: "实时网络",
      install: "安装",
      how: "运行原理",
      ecosystem: "生态",
      settlement: "结算",
      trust: "信任",
    },
  },
  ja: {
    brand: "TokenSwitch",
    tagline: "遊休 AI トークンの共有ネットワーク",
    nav: {
      network: "ネットワーク",
      modelHub: "Model Hub",
      markets: "マーケット",
      earn: "収益化",
      docs: "ドキュメント",
      getStarted: "共有を始める",
      github: "GitHub",
      telegram: "Telegram",
      x: "X",
    },
    hero: {
      title: "使っていない AI トークンを共有",
      metaDescription:
        "さまざまな AI サブスクリプションと API の遊休トークン能力を TokenSwitch で共有できます。Client と上游認証情報は Linux ノードに残り、Router がアクセス、計測、決済を担当します。",
      linuxNote: "クライアントには Linux ホスト（amd64 または arm64）が必要です。",
      ctaJoin: "遊休トークンを共有",
      ctaMarkets: "マーケットを見る",
    },
    slideDetails: {
      moreLabel: "仕組みの詳細を読む",
      map: "地図上の各リージョンは単一の tokenswitch-router プロセスです。Provider Client が張る reverse SSH tunnel を保持し、署名を検証して Client が信頼する identity context を注入します。上游 Provider の認証情報は tokenswitch-client を実行するマシンに残るため、リージョンが侵害されてもサブスクリプションを再生できません。24 時間の数値は、コミュニティ運営 Router を含む一覧表示された各リージョンの公開 usage endpoint の純粋な集計で、メール、Share、金額は公開されません。",
      install: "セットアップに必要なのはリージョンと Router アカウントのオーナーメールだけです。メールは Share アクセスと市場収益のためノードを紐付けます。新規インストールは既定で Router コンソールから開くため、ローカル Web UI パスワードはコマンドに埋め込みません。起動後は Provider アカウントを追加し、Share を作成または紐付け、Router Share URL またはリージョンの統合モデルエンドポイントで呼び出します。",
      how: "モデルを時々使うなら Token Market の従量課金、継続利用なら Share の席、作業環境が必要なら Client を選べます。残高は地域ごとに独立しています。",
    },
    atlas: {
      heroEyebrow: "遊休 AI トークンネットワーク",
      eyebrow: "ライブネットワーク図",
      consumer: "利用者",
      market: "マーケット",
      router: "Router",
      provider: "Provider Client",
      tunnel: "SSH リバーストンネル",
      regions: "リージョン",
      listings: "マーケット出品",
      installTitle: "クライアントをインストール",
      installHint: "リージョンを選び、1 行のコマンドをコピーします。",
      installToggle: "インストールコマンドをカスタマイズ",
      proofKeys: "キーはプロバイダーノードに保持",
      proofMetered: "Router が計測と精算を担当",
      proofLive: "リージョンはライブ状態を公開",
    },
    visuals: {
      installAlt: "tokenswitch-client のインストールのイラスト：前面パネルに埋め込み Web UI ダッシュボードが光る小型 Linux ホームサーバー。開いたベイに 3 本の Provider の金の鍵、ワンラインインストールの経路に沿ってパッケージが降り、安全なトンネルケーブルがリージョン Router へ伸びる",
      routeAlt: "TokenSwitch のトラフィック経路のイラスト：コンシューマのノート PC が署名付き API リクエストを送り、検証シールとメーター計を備えたリージョン Router のゲートを通り、Provider ノード自身が Router へ外向きに張ったリバース SSH トンネルを経て Provider の家へ。金の API キーは家中に施錠されたまま、上流 AI プロバイダが云上から応答する",
      ecosystemAlt: "Client と Router が Share Market・Client Market とつながるイラスト",
      settlementAlt: "購入者の前払い、提供確認、7 日間の保留、残高入金を示すイラスト",
      securityAlt: "Provider のキーが保護されたローカルノード内に残るイラスト",
    },
    install: {
      badge: "install",
      providersCaption: "対応済みのサブスクリプションとプロバイダー",
      linuxNote: "Linux（amd64 / arm64）ワンラインインストール。",
      region: "リージョン",
      email: "オーナーメール",
      emailPlaceholder: "you@example.com",
      consoleHint: "Router アカウントのメールアドレスを入力してください。インストール後は Router コンソールから Client を開きます。インストール時の Web UI パスワードは不要です。",
      copy: "インストールコマンドをコピー",
      copied: "コピー済み",
      pasteHint: "Linux サーバーに貼り付けて実行してください。",
      unavailable: "このリージョンは現在到達できません。別のリージョンを選んでください。",
      incomplete: "オーナーメールを入力するとコマンドが生成されます。",
      copyFailed: "コピーできませんでした。上のコマンドを選択して手動でコピーしてください。",
      moreWays: "その他のインストール方法",
    },
    stats: {
      regions: "リージョン",
      servers: "サーバー",
      connections: "接続",
      shares: "Share",
      live: "ライブ",
      snapshot: "スナップショット",
      explore: "ネットワークを見る",
    },
    usage: {
      title: "24時間のトークン使用量",
      subtitle:
        "過去24時間にネットワーク全体でルーティングされたトークンの合計。掲載されている各 Router の公開使用量フィードを集計しています。",
      total: "合計トークン",
      input: "入力",
      output: "出力",
      cache: "キャッシュ",
      showModels: (n: number) => `${n} 個のモデルを表示`,
      hideModels: "モデルを隠す",
      otherModels: (n: number) => `その他 ${n} 個のモデル`,
      noData: "データなし",
      partial: (reporting: number, total: number) =>
        `${total} リージョン中 ${reporting} が応答。以下の合計は下限値です。未応答：`,
    },
    ecosystem: {
      title: "2 つのプログラムと 3 つの共有方法",
      subtitle:
        "Client は上流の認証情報を保存し、Router は従量課金、レンタル、決済を管理します。",
      programsLabel: "コアプログラム",
      marketsLabel: "Router 内蔵マーケット",
      client: {
        title: "Client",
        desc: "tokenswitch-client：ローカル Linux ランタイムと Web UI。",
        cta: "インストール",
      },
      router: {
        title: "Router",
        desc: "tokenswitch-router：アクセス、計測、精算、残高。",
        cta: "ネットワーク",
      },
      shareMarket: {
        title: "Share Market",
        desc: "遊休トークン容量を席単位で貸出。",
        cta: "リスティングを見る",
      },
      clientMarket: {
        title: "Client Market",
        desc: "オンライン Client を出口 IP 付きで月貸し。",
        cta: "Client を見る",
      },
    },
    howItWorks: {
      title: "ネットワークの仕組み",
      subtitle:
        "Router がリクエストを中継して課金します。上流の認証情報は販売者の Client に残ります。",
      steps: [
        {
          bold: "共有。",
          text: "余った利用枠を従量制または席単位で提供。",
        },
        {
          bold: "ルート。",
          text: "Router が公開トラフィックを受けて計測。",
        },
        {
          bold: "収益。",
          text: "確認済みの利用がプラットフォーム残高になる。",
        },
      ],
      labels: {
        tunnel: "SSH トンネル",
        request: "API リクエスト",
        response: "レスポンス",
      },
      nodes: {
        client: "client",
        clientCap: "プロバイダーノード",
        router: "router",
        routerCap: "グローバルエッジ",
        market: "market",
        marketCap: "Router 内モジュール",
        consumer: "利用者",
        consumerCap: "どこでも",
      },
    },
    earn: {
      title: "プロバイダー収益の精算",
      subtitle:
        "購入者は地域の残高で支払い、販売者には実際の支払額に応じて収益が入ります。",
      flow: ["残高で決済", "提供を確認", "7 日間の精算期間", "残高に入金"],
      breakdown:
        "7 日間の保留後、リージョン手数料を差し引いた収益が残高に入ります。残高は支払い、送金、バウチャー化に使えますが、外部への出金はできません。",
      cta: "共有を始める",
    },
    map: {
      title: "ライブネットワーク",
      subtitle: "リージョンノードをクリックしてネットワークを探索。各リージョンでは単一の tokenswitch-router がリクエスト署名を検証しトラフィックを計量——Provider のキーはクライアントノードから出ません。",
      clients: (n: number) => `${n} クライアント`,
      legendServer: "Router",
      legendClient: "Provider（国別集計）",
    },
    network: {
      title: "ネットワーク",
      h1: "TokenSwitch ネットワーク",
      community: "コミュニティ運営",
      subtitle: "プロバイダートンネルが接続し Share が稼働するリアルタイムエッジノード。",
      explainer: {
        title: "TokenSwitch のリージョンとは",
        items: [
          {
            title: "リージョンごとに Router は 1 つ",
            desc: "各リージョンで動くのは tokenswitch-router のプロセス 1 つだけです。公開サブドメインを終端し、プロバイダークライアントが張る SSH 逆トンネルを保持し、すべてのリクエストの署名を検証して、クライアントが信頼する ID コンテキストを注入します。その上位に中央コントロールプレーンはありません。",
          },
          {
            title: "認証情報はプロバイダーの手元に残る",
            desc: "Claude / Codex / Gemini の認証情報は tokenswitch-client が動くマシンから出ません。Router はトンネル越しにプロトコル通信を転送するだけで、上流 API キーを平文で保存しません。したがってリージョンが侵害されてもサブスクを再利用されることはありません。",
          },
          {
            title: "利用量は公開、ID は非公開",
            desc: "上の 24h の数値は各リージョンの公開利用量エンドポイント由来の純粋な集計値です。総量、入力/出力/キャッシュの内訳、モデル別の行、稼働中の Share とクライアント数のみで、メール・Share・アカウント・金額は含みません。",
          },
        ],
      },
      healthy: "正常",
      down: "ダウン",
      latency: "レイテンシ",
      clients: "オンラインクライアント",
      dashboard: "ダッシュボード",
      clientMarket: "Client Market",
      shareMarket: "Share Market",
      tokens24h: "24hトークン",
      selfHost: "独自リージョンを運用",
      selfHostDesc: "独自ドメインに tokenswitch-router をデプロイし、オープンネットワークに参加。",
      selfHostCta: "Router デプロイドキュメント",
      loading: "リージョン読み込み中…",
    },
    download: {
      howtoSteps: [
        { name: "リージョンを選択", text: "ネットワークページでホストに近い regional router を選びます。各リージョンは独立した tokenswitch-router です。" },
        { name: "Router アカウントのメールを使う", text: "オーナーメールは Share アクセスと市場収益のため、インストールを Router アカウントに紐付けます。インストール前後に同じメールで Router にログインできます。" },
        { name: "インストールコマンドを実行", text: "Linux ホスト（amd64 または arm64）で root として生成された curl コマンドを実行します。コマンドに含まれるのは Router URL とオーナーメールだけで、Web UI パスワードは埋め込みません。" },
        { name: "Router コンソールから Client を開く", text: "新規インストールは既定で Router コンソール経由でサインインします。Provider アカウントを追加し、Share を作成または紐付け、Router Share URL またはリージョンの統合モデルエンドポイント経由で呼び出します。" },
      ],
      title: "Client をインストール",
      h1: "TokenSwitch Client をインストール",
      explainer: {
        title: "インストール前に",
        items: [
          { title: "Linux amd64 / arm64 のみ", desc: "tokenswitch-client は埋め込み管理 Web UI を持つ単一の Rust バイナリです。VPS、NAS、自宅の余剰マシンで動作します。デスクトップ版は終了しており、macOS や Windows 向けはありません。" },
          { title: "セットアップに必要なもの", desc: "標準インストールに必要なのは Router URL とオーナーメールだけです。メールはノードを Router アカウントに紐付けます。新規インストールは既定で Router コンソールにサインインし、独立したローカルパスワードは高度な任意設定です。このサイトが収集することはありません。" },
          { title: "起動後", desc: "Router コンソールから Client を開き、Provider アカウントを追加して Share を作成または紐付けます。推論は Router Share URL またはリージョンの統合モデルエンドポイントを使います。ローカルポート 15721 は管理/制御面であり、公開推論リバースプロキシではありません。" },
        ],
      },
      subtitle: "TokenSwitch Client こと tokenswitch-client は、Router コンソールと埋め込み Web UI で管理する Linux 向け Provider runtime です。デスクトップ版は終了しました。",
      scriptTitle: "推奨: ワンラインインストール",
      scriptDesc: "ホームページのインストールカードを使うか、リージョン Router にログインして Clients ページから同じガイド付きコマンドをコピーしてください。",
      goInstall: "インストールカードを開く",
      binaryTitle: "Linux バイナリ",
      binaryDesc: "手動アップグレード、オフラインインストール、高度な OpenRC/Alpine デプロイでは、GitHub Releases から amd64/arm64 バイナリと SHA-256 チェックサムをダウンロードできます。",
      version: "バージョン",
      downloadBtn: "ダウンロード",
      allReleases: "GitHub の全リリース",
      afterDownload: "次は？",
      paths: [
        { title: "自分で使う", desc: "プライベート Share を作成し、Router Share URL またはリージョンの統合モデルエンドポイント経由で呼び出します。" },
        { title: "友人と共有", desc: "メールホワイトリストで無料またはプライベート Share を作成します。リクエストは Router 経由です。" },
        { title: "収益化", desc: "Token Market での従量販売、Share の席の貸し出し、オンライン Client のリースから選べます。", href: "earn" },
      ],
    },
    earnPage: {
      title: "遊休 AI トークンを収益に",
      h1: "TokenSwitch で遊休 AI トークンを収益に",
      subtitle: "夜間だけ空く利用枠は時間帯を指定して従量販売できます。継続して提供できる場合は月単位の席やオンライン Client も選べます。",
      compareTitle: "販売方法を比較",
      sellingGuide: "Share の出品と受付時間の設定ガイド（中国語）",
      shareMarket: "Share Market",
      clientMarket: "Client Market",
      rows: {
        sell: {
          label: "提供するもの",
          token: "対象 Share によるテキストモデルの呼び出し",
          share: "自分の Share から割り当てたトークン利用席",
          client: "オンラインの Client（出口 IP とリージョン付き）",
        },
        billing: {
          label: "課金",
          token: "モデルと提供元ごとに Router が定める従量料金",
          share: "席の月額、購入者の残高から前払い",
          client: "無料、または月額を購入者の残高から前払い",
        },
        payout: {
          label: "支払い",
          token: "実際の支払額から手数料を引き、保留がなければ 7 日後に入金",
          share: "提供済みサービス分が 7 日後に残高へ入金",
          client: "同じく 7 日後に残高へ入金",
        },
        fee: {
          label: "手数料",
          token: "実際の支払額に対する地域の手数料",
          share: "リージョンのサービス手数料（既定 10%）",
          client: "リージョンのサービス手数料（既定 10%）",
        },
        fit: {
          label: "向いている人",
          token: "夜間の空き枠やリセット間近の残量",
          share: "対応 Provider のトークン容量が余っている",
          client: "出口 IP の良い Client を常時オンラインにしている",
        },
      },
      steps: {
        title: "4 ステップで開始",
        items: [
          "Linux ホストにクライアント（tokenswitch-client）をインストール。",
          "Client URL を開き、所有者のメールでログイン。利用枠の再販売が許可されているか確認します。",
          "従量販売では非公開 Share を作り、Token Market で受付時間、上限、有効期限を設定します。席や Client は各市場で出品します。",
          "従量販売の収益は Token Market の利用履歴で、レンタル収益はプロバイダー設定で確認できます。",
        ],
      },
    },
    marketsPage: {
      title: "マーケット",
      h1: "TokenSwitch マーケット",
      subtitle: "モデルを従量制で使う、Share の席を借りる、Client の作業環境を借りる。提供内容と米ドル残高は地域ごとに独立しています。",
      tokenTitle: "Token Market",
      tokenDesc: "モデルと提供元を選び、ブラウザーから有料で試せます。HTTP Responses のテキスト API には専用キーと価格上限を設定できます。",
      tokenGuide: "使い方",
      tokenApi: "API 接続",
      tokenBilling: "料金と異議申し立て",
      guideLanguage: "ガイド（中国語）",
      availability: "モデル一覧を確認できた地域に Token Market へのリンクを表示します。最新の価格と受付状況は各 Router でご確認ください。",
      admissionGuide: "運営者向け受け入れガイド（中国語）",
      explainer: {
        title: "支払いの前に",
        items: [
          {
            title: "1 回の料金",
            desc: "従量制では残高が $0.10 以上必要です。いったんこの額を確保し、入出力とキャッシュの使用量で精算します。実際の料金は増減します。",
          },
          {
            title: "リクエストの送信先",
            desc: "従量制のリクエストは販売者の Client で処理されます。確認済みの表示は地域の運営者による審査を示し、モデル開発元の認証は含みません。機密情報の送信は避けてください。",
          },
          {
            title: "地域ごとのウォレット",
            desc: "従量利用とレンタルは同じ地域の残高から支払います。地域の決済方法やバウチャーで入金できます。残高は支払い、メール送金、バウチャー発行に使えます。外部への出金はできません。",
          },
        ],
      },
      shareTitle: "Share Market",
      shareDesc:
        "特定の Share の席を借ります。月額、利用枠、同時実行上限、試用条件を比較できます。",
      clientTitle: "Client Market",
      clientDesc:
        "オンライン Client と出口 IP を借り、専用の作業環境で自分のアカウントを使います。ホスト OS は販売者が管理します。",
      pickRegion: "リージョンを選択",
      open: "開く",
      stats: {
        onlineShares: "オンライン Share",
        listings: "Share Market の出品数",
      },
    },
    modelHubPage: {
      title: "Model Hub",
      h1: "1 つのリージョン統合エンドポイントを Share 横断でルーティング",
      intro: "Model Hub は api.<region-domain> で提供される Claude、Codex、Gemini 互換の統合 API 入口です。どの requested model をどの Share が処理するかは、自分のルーティングテーブルが決めます。",
      sections: [
        { h: "Exact ルートとワイルドカード", body: "App と requested model の組を Share キューにマップするか、明示的な `*` をフォールバックに使えます。TokenSwitch はモデル名を書き換えず、既定 Share を勝手に作りません。" },
        { h: "信頼境界を変えないフェイルオーバー", body: "1 つの優先 Share と最大 5 つのバックアップを設定できます。オフラインやサーキットブレイク中の対象はルールに従ってスキップされ、認可、計量、クォータ、市場会計は選択された Share に残ります。" },
        { h: "Agent-aware routing", body: "Router はパス、ヘッダー、フィンガープリントで対応 Agent Client を区別し、Agent 別ルートを適用できます。互換性は証拠ベースで、Share と checkout 表示に示されます。" },
        { h: "開始方法", body: "Share を借りるかアクセス権を取得し、regional router にログインして Clients / Model Hub で route を設定します。その後は Router user API token で統合エンドポイントを呼び出します。固定 Share が必要な場合は direct share URL も使えます。" },
      ],
    },
    securityPage: {
      title: "トラストセンター",
      subtitle: "TokenSwitch がプロバイダー、利用者、プラットフォーム境界をどう保護するか。",
      h1: "Trust center",
      intro: "Provider ノードに残るもの、Router が見えるもの、Client Market workspace の分離ができることとできないことを正確に説明します。",
      sections: [
        { h: "Provider 認証情報の境界", body: "上游 Provider の認証情報は tokenswitch-client に追加され、それを実行するマシンに残ります。Router が同期するのは Share メタデータ、サブドメイン、認可リスト、計量事実であり、上游 API key ではありません。" },
        { h: "Consumer の境界", body: "Share と Model Hub には Router のユーザートークンを使います。Token Market の専用キーは残高を使えるため、提供元、モデル、価格、利用額を制限してください。販売者はリクエストを処理し、保存する可能性があります。" },
        { h: "Client Market は root hosting ではありません", body: "Client Market がリースするのはオンライン Client 能力と分離 workspace であり、VPS、root shell、物理マシンそのものではありません。リース中 seller はその Client 能力を使えませんが、ホスト OS と root アカウントは seller が管理します。workspace 分離をハードウェアレベルまたは root レベルの信頼境界と見なさないでください。" },
        { h: "Abuse prevention と moderation", body: "Router は明確に違反するリクエストを転送前にルールで遮断できます。公開市場シグナルは集計済み違反回数を示し、リクエスト本文は公開しません。証拠の扱いと保持は Router policy に制限されます。詳しくは privacy page をご覧ください。" },
        { h: "Platform balance の境界", body: "各 Router の米ドル残高は独立しています。従量利用、レンタル、メール送金、バウチャー発行に使えます。外部への出金はできません。" },
      ],
      homeSummaries: {
        provider: "キーはプロバイダーノードに残る。",
        consumer: "確認できないサービスは購入者に戻る。",
        platform: "閉じた残高台帳。外部出金なし。",
      },
      detailsLabel: "完全なトラスト境界を見る",
      provider: {
        title: "プロバイダー",
        items: [
          "上流 API キーはクライアントノードに留まり、マーケットや本サイトには送られません。",
          "Share はメタデータのみ同期——Router はサブドメインと許可リストのみ保存し、秘密情報は持ちません。",
          "収益になるのは、購入者が支払い済みで Router が提供を確認したサービスだけで、自動的に残高へ入金されます。",
        ],
      },
      consumer: {
        title: "利用者",
        items: [
          "自分の Router ユーザー API トークン（スコープは share:invoke）で呼び出します。",
          "有料レンタルは月単位で残高から前払い。Router が確認できなかったサービス時間は残高に戻ります。",
          "有料レンタルの開始には初回分の残高が必要です。トライアル自体は課金されません。",
        ],
      },
      platform: {
        title: "プラットフォーム境界",
        items: [
          "残高は各 Router の USD 複式元帳で管理され、不整合が見つかれば帳簿を書き換えず関連資金を凍結します。",
          "残高は閉じた仕組みです。出金も外部返金もできず、レンタルの支払い、メールでの送金、カード化に使えます。",
          "Router オーナーは違反リクエストを Share に届く前に遮断でき、リスティングには各アカウントの直近 30 日の違反回数が表示されます。",
        ],
      },
    },
    aboutPage: {
      title: "About",
      h1: "TokenSwitch について",
      intro: "TokenSwitch は余った AI 利用枠を共有するオープンネットワークです。各地域が独自の Router を運営します。",
      sections: [
        {
          h: "存在意義",
          body: "夜間に余る利用枠を、ある作業だけモデルを使いたい人に提供できます。Token Market は従量制で、継続して使う場合は Share の席を借りる方法もあります。",
        },
        {
          h: "プロジェクトの構成",
          body: "ネットワークを支えるソフトウェアは 2 つです。Linux で動く tokenswitch-client が認証情報を保存し、逆 SSH トンネルを確立します。tokenswitch-router は署名検証、計測、決済を行い、Token Market、Share Market、Client Market を提供します。",
        },
        {
          h: "ネットワークの組織",
          body: "中央コントロールプレーンはありません。各リージョンは独立した Router で運営され、公式サイトは公開・匿名の用量数値を集計するだけです。マーケットはクローズドループで、残高は消費・メールでの送金・バウチャー発行ができ、外部出金はサポートされません。",
        },
        {
          h: "オープンな開発",
          body: "サイト・クライアント・Router・ドキュメントはすべて GitHub の Xiechengqi 組織で公開開発されています。issue、リージョン提案、ドキュメント修正を歓迎します。",
        },
      ],
    },
    contactPage: {
      title: "連絡先",
      h1: "連絡先",
      intro: "プロジェクトへの最速の連絡手段は公開チャンネルです。コードレベルの問題は該当リポジトリで issue を立ててください。議論が検索可能に残ります。",
      sections: [
        {
          h: "コミュニティチャンネル",
          body: "Telegram: t.me/tokenswitchorg —— ネットワークのお知らせ、リージョン状況、ユーザーの質問。X: @TokenSwitch —— リリースノートとプロジェクトの更新。",
        },
        {
          h: "コードとドキュメント",
          body: "GitHub: github.com/Xiechengqi/tokenswitch（本サイト）、tokenswitch-client（Linux Provider ランタイム）、tokenswitch-router（リージョンルーティング・計量・マーケット・残高）、tokenswitch-docsify（ドキュメントサイト）。バグや機能リクエストは該当リポジトリの issue へ。",
        },
        {
          h: "リージョン固有の質問",
          body: "各リージョンは独立運営です。特定リージョンの支払いチャンネル、サービス料率、稼働状況については、そのリージョンの Router が公開する連絡先を使ってください——各リージョンのマーケットは運営者自身が管理しています。",
        },
        {
          h: "セキュリティ報告",
          body: "クライアント、Router、本サイトにセキュリティ問題を発見したと思われる場合、公開しないでください。該当 GitHub リポジトリでプライベートなセキュリティ advisory を開くか、プロジェクトの Telegram チャンネルからメンテナへ連絡してください。",
        },
      ],
    },
    privacyPage: {
      title: "プライバシー",
      h1: "プライバシーとデータの扱い",
      intro: "このページは、TokenSwitch のサイトとネットワークがデータをどう扱うかを平易な言葉で説明します。法的な定型文ではなく、システムアーキテクチャの事実を反映したものです。",
      sections: [
        {
          h: "このサイトが収集するもの",
          body: "tokenswitch.org は静的なマーケティングサイトです。トラッキング Cookie なし、アナリティクスビーコンなし、第三者広告スクリプトなし。インストールコマンドのフォームはブラウザ内でローカルにコマンドを組み立てるだけで、入力したメールと Web UI パスワードが本サイトへ送信されることはありません。",
        },
        {
          h: "自分のノードに残るもの",
          body: "上流の認証情報は Client の端末に保存されます。Client URL を開いて Router にログインします。インストール時のパスワード指定はできません。Router は Share のメタデータと権限を保存します。",
        },
        {
          h: "Router が見えるもの",
          body: "リージョン Router は自身がルーティングするトラフィックを計量します。Share ごとのリクエスト数、トークン用量、サービス健全性で、メールで識別される Router アカウントに紐づきます。この計量が課金と決済の計算元です。本サイトが公開する 24 時間の数値は、これら公開 usage エンドポイントの純粋な集計で、メール・Share の身元・金額は露出しません。",
        },
        {
          h: "マーケットと残高データ",
          body: "利用先の Router は従量注文、レンタル、残高の変動を記録します。Token Market は販売者の Client に本文を送信し、販売者が保存する場合があります。パスワード、個人情報、機密コードを送信しないでください。",
        },
        {
          h: "問い合わせ",
          body: "特定リージョンのデータに関する質問はそのリージョンの運営者へ。サイト自体については連絡先ページのチャンネルをご利用ください。",
        },
      ],
    },
    faqPage: {
      title: "FAQ",
      h1: "TokenSwitch よくある質問",
      description: "従量課金、レンタル、専用キーの上限、出品、提供元の確認、決済について。",
      items: [
        {
          q: "TokenSwitch とは？",
          a: "TokenSwitch は AI 利用枠の提供者と利用者をつなぎます。Token Market では従量制でモデルを利用し、Share Market では席を、Client Market では作業環境を借りられます。",
        },
        {
          q: "Token Market の費用を抑えるには？",
          a: "ブラウザーでの試用も有料です。API キーには提供元、モデル、価格倍率、利用額の上限を設定できます。すべてを選ぶと今後追加される確認済みの提供元も含みます。低価格の枠が空いていない場合、上限内で高い提供元に切り替わることがあります。",
        },
        {
          q: "確認済みの表示は誰が審査したものですか？",
          a: "各 Router の運営者が Share と対象モデルを確認します。バッジを開くと説明が読めます。モデル開発元の認証は含みません。",
        },
        {
          q: "夜間だけ販売できますか？",
          a: "はい。再販売の許可を確認し、Token Market で受付時間と上限を設定します。市場用メールへの権限付与も可能です。標準の組み合わせは公開後に自動で対象になります。カスタム Responses は個別審査が必要です。",
        },
        {
          q: "転売 API キーを買うのと何が違うの？",
          a: "上流の認証情報は販売者の端末に残ります。Share への接続には Router のユーザートークン、従量課金の Responses には残高を使える専用キー tm_live_… を使います。",
        },
        {
          q: "代行チャージやアカウント共有サービスとの違いは？",
          a: "自分の Router アカウントでモデルの利用や席を購入します。販売者が上流アカウントを管理し、支払いは地域の残高から行います。",
        },
        {
          q: "公式 Claude / Codex API との違いは？",
          a: "利用者はプロバイダーが共有する遊休トークン容量へのルーティングアクセスを購入します。プロバイダーはノード上にアカウントとキーを保持し、ネットワークがルーティング・計測・課金を担当します。",
        },
        {
          q: "対応プロバイダーは？",
          a: "Client は Claude、Codex、Gemini のプロトコルと複数のプロバイダー設定に対応します。Token Market は標準の HTTP Responses テキスト API に対応し、対象モデルと提供元は地域ごとに異なります。",
        },
        {
          q: "共有で BAN される？",
          a: "上流プロバイダー規約の遵守は自己責任。TokenSwitch はトラフィックをルーティングするだけで、ポリシー回避はしません。",
        },
        {
          q: "Free Share とは？",
          a: "freeAccess を有効にした Share は条件を満たすログインユーザーが無料で利用できます。公開中は席の出品や Token Market の新規受注はできません。",
        },
        {
          q: "お金はどうやって受け取る？",
          a: "購入者は Router 上のプラットフォーム残高から支払います。サービス提供から 7 日後、リージョンのサービス手数料を差し引いた収益が自動であなたの残高に入ります。外部への出金はできません。残高は支払い、メールでの送金、またはバウチャーカードにしてバウチャーマーケットで販売できます。",
        },
        {
          q: "Share Market の仕組みは？",
          a: "1 つのリスティングで最大 20 席、席ごとに月額・利用上限・同時実行上限を設定できます。成約ウィンドウはありません。有料席はたいてい無料トライアル（既定 12 時間）から始まり、その後の月額は残高から引き落とされます。",
        },
        {
          q: "残高のチャージ方法は？",
          a: "リージョンがチャージを開放していれば、DujiaoPay や Binance Pay などのチャネルで支払えます。バウチャーマーケットで他のユーザーからカードを買って引き換えることもできます。カード代金は買い手が売り手にオフラインで支払い、Router はカードの受け渡しだけを行います。",
        },
        {
          q: "クライアントと TokenSwitch の関係は？",
          a: "TokenSwitch はネットワーク/エコシステムブランド。プロバイダークライアントランタイムは tokenswitch-client（デスクトップ版は終了）。",
        },
        {
          q: "パブリック IP は必要？",
          a: "不要。クライアントは SSH リバーストンネルで Router に接続。",
        },
        {
          q: "Router を自前ホストできる？",
          a: "はい。独自ドメインに tokenswitch-router をデプロイします。DNS、TLS、クライアント導入はドキュメントを参照してください。",
        },
        {
          q: "ライブネットワークデータの出所は？",
          a: "ビルド時にスナップショットをベイクし、利用可能なら Router の公開 API とシンガポール・米国のノード一覧から更新。",
        },
      ],
    },
    footer: {
      copyright: "© 2026 TokenSwitch",
      components: "コンポーネント",
      regions: "リージョン",
      security: "セキュリティ",
      faq: "FAQ",
      telegram: "Telegram",
      x: "X",
      clientRepo: "tokenswitch-client（クライアント）",
      about: "概要",
      contact: "連絡先",
      privacy: "プライバシー",
      aiResources: "AI エージェント向け",
    },
    lang: { en: "EN", zh: "中文", ja: "日本語" },
    notFound: { title: "ページが見つかりません", back: "ホームに戻る" },
    a11y: {
      skipToContent: "本文へスキップ",
      menu: "メニューを開く",
      closeMenu: "メニューを閉じる",
      backToTop: "トップへ戻る",
      language: "言語",
    },
    validator: {
      title: "エージェントの互換性",
      description: "エージェントとプロバイダーの組み合わせごとに、基本的な対話、ツールの使用、複数ターンの会話のテスト結果を確認できます。",
      open: "テスト結果を見る",
      alt: "エージェントとプロバイダーの互換性一覧",
      scroll: "横にスクロールしてすべてのプロバイダーを表示できます。",
    },
    slideNav: {
      label: "スライドナビゲーション",
      validator: "互換性",
      overview: "概要",
      network: "ライブネットワーク",
      install: "インストール",
      how: "仕組み",
      ecosystem: "エコシステム",
      settlement: "精算",
      trust: "信頼",
    },
  },
} as const;

export function getDict(locale: Locale): Dict {
  return dict[locale];
}

export function localePath(locale: Locale, path = ""): string {
  // The English home is the bare domain, not `/en/` — see `lib/seo.ts`. Internal
  // links have to agree with the canonical, otherwise half the site points one
  // way and the canonical points the other.
  if (locale === "en" && (!path || path === "/")) return "/";
  const base = `/${locale}`;
  if (!path || path === "/") return `${base}/`;
  const clean = path.startsWith("/") ? path.slice(1) : path;
  return `${base}/${clean}${clean.endsWith("/") ? "" : "/"}`;
}

export function switchLocalePath(currentLocale: Locale, target: Locale, pathname: string): string {
  const rest = pathname.replace(new RegExp(`^/${currentLocale}`), "") || "/";
  return localePath(target, rest === "/" ? "" : rest.replace(/^\//, ""));
}
