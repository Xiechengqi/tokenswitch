import type { Locale } from "./types";

export type Dict = (typeof dict)[Locale];

const dict = {
  en: {
    brand: "TokenSwitch",
    tagline: "The network for sharing idle AI tokens",
    nav: {
      network: "Network",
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
        "Share unused Claude, Codex and Gemini token capacity through TokenSwitch. Your client and keys stay on your Linux node; routers handle access, metering and settlement.",
      linuxNote: "The client needs a Linux host (amd64 or arm64).",
      ctaJoin: "Share idle tokens",
      ctaMarkets: "Browse markets",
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
      installAlt: "Illustration of a Linux client node connecting to a regional router through a secure tunnel",
      routeAlt: "Illustration of requests passing through a router to a provider client while a reverse tunnel returns",
      ecosystemAlt: "Illustration of the client and router connected to Share Market and Client Market",
      settlementAlt: "Illustration of buyer prepayment, delivery confirmation, a seven-day hold and balance credit",
      securityAlt: "Illustration of provider keys remaining inside a protected local node",
    },
    install: {
      badge: "install",
      linuxNote: "One-line install on Linux (amd64 / arm64).",
      region: "Region",
      email: "Owner email",
      emailPlaceholder: "you@example.com",
      password: "Web UI password",
      passwordPlaceholder: "Choose a password",
      passwordHint: "Used for your provider node Web UI login. Never sent to this website.",
      copy: "Copy install command",
      copied: "Copied",
      pasteHint: "Paste and run it on your Linux server.",
      unavailable: "This region is currently unreachable. Pick another region to install.",
      incomplete: "Enter your email and a Web UI password to build the command.",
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
      title: "Two programs, two markets",
      subtitle:
        "Client holds credentials and tunnels. Router meters traffic and hosts both markets.",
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
        desc: "Online Clients, leased monthly with exit IP.",
        cta: "Browse Clients",
      },
    },
    howItWorks: {
      title: "How the network works",
      subtitle:
        "Requests enter through a router; the keys stay on the provider node that answers them.",
      steps: [
        {
          bold: "Share.",
          text: "Open unused token capacity from your client.",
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
        "Buyers prepay from router balance. Only confirmed delivery becomes earnings.",
      flow: ["Buyer prepays", "Confirmed delivery", "7-day hold", "Credited to balance"],
      breakdown:
        "After the 7-day hold, earnings minus the region fee enter your balance. Spend it, send it by email, or issue vouchers; external withdrawal is not supported.",
      cta: "Start sharing",
    },
    map: {
      title: "Live network",
      subtitle: "Click a region node to explore the network.",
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
            desc: "Your Claude, Codex and Gemini credentials never leave the machine running tokenswitch-client. The router forwards protocol traffic through the tunnel and stores no upstream API key in plaintext, so a compromised region cannot replay your subscription.",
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
      title: "Install the client",
      h1: "Install the TokenSwitch client",
      explainer: {
        title: "Before you install",
        items: [
          {
            title: "Linux only, amd64 or arm64",
            desc: "tokenswitch-client is a single Rust binary with an embedded Web UI. It runs on a VPS, a NAS or a spare box at home. Desktop builds are discontinued — there is nothing to install on macOS or Windows.",
          },
          {
            title: "What setup asks for",
            desc: "An owner email, a Web UI password and a region. The email binds your node to your router account for share access and market earnings. The password is only for your own Web UI login and is never sent to this website.",
          },
          {
            title: "Once it is running",
            desc: "Add your Claude, Codex and Gemini providers, point your local CLIs at the node's reverse proxy, then optionally open a share and list a seat. Nothing is published until you list it.",
          },
        ],
      },
      subtitle:
        "The TokenSwitch client is tokenswitch-client — a Linux provider runtime with an embedded Web UI. Desktop builds are discontinued.",
      scriptTitle: "Recommended: one-line install",
      scriptDesc: "Use the homepage install card, or copy the same flow here after picking a region.",
      goInstall: "Open install card",
      binaryTitle: "Linux binary",
      binaryDesc:
        "Download the amd64 or arm64 binary from GitHub Releases when you cannot run the install script.",
      version: "Version",
      downloadBtn: "Download",
      allReleases: "All releases on GitHub",
      afterDownload: "What next?",
      paths: [
        { title: "Personal use", desc: "Point Claude, Codex & Gemini CLIs at your provider node." },
        { title: "Share with friends", desc: "Free or private shares via email whitelist." },
        {
          title: "Monetize",
          desc: "List idle token capacity on Share Market, or lease your online Client on Client Market.",
          href: "earn",
        },
      ],
    },
    earnPage: {
      title: "Turn idle AI tokens into income",
      h1: "Turn idle AI tokens into income with TokenSwitch",
      subtitle: "Two things you can rent out: AI token capacity you are not using, or a Client you keep online.",
      compareTitle: "Choose your model",
      shareMarket: "Share Market",
      clientMarket: "Client Market",
      rows: {
        sell: {
          label: "What you rent out",
          share: "Access to token capacity allocated from your share",
          client: "Your online Client, with its exit IP and region",
        },
        billing: {
          label: "Billing",
          share: "Monthly seat price, prepaid from the buyer's balance",
          client: "Free, or a monthly price prepaid from the buyer's balance",
        },
        payout: {
          label: "Payout",
          share: "Delivered service credits your balance after 7 days",
          client: "Same: credited to your balance after 7 days",
        },
        fee: {
          label: "Platform fee",
          share: "The region's service fee (10% by default)",
          client: "The region's service fee (10% by default)",
        },
        fit: {
          label: "Best for",
          share: "You have Claude / Codex / Gemini token capacity to spare",
          client: "You keep a Client online with a good exit IP",
        },
      },
      steps: {
        title: "Get started in four steps",
        items: [
          "Install the client (tokenswitch-client) on a Linux host.",
          "Complete setup and bind your owner email on the router.",
          "Create a share and list idle token capacity on Share Market, or list your Client on Client Market.",
          "Track delivered service and earnings in Provider settings on the router.",
        ],
      },
    },
    marketsPage: {
      title: "Markets",
      h1: "TokenSwitch markets",
      subtitle: "Two rental markets, both hosted by the router in every region and paid from one platform balance.",
      explainer: {
        title: "How the markets differ",
        items: [
          {
            title: "Share Market rents capacity",
            desc: "A share packages unused AI token capacity into up to 20 seats. Each seat carries its own monthly price, usage cap and concurrency limit. Most paid seats start with a free trial (12 hours by default), so a buyer can check the capacity before paying for it.",
          },
          {
            title: "Client Market rents a running Client",
            desc: "A listing is a seller's Client that is online right now, shown with its measured exit IP, region and uptime. The renter gets an isolated workspace on it and adds their own provider accounts; the seller cannot use that Client during the lease.",
          },
          {
            title: "One balance, and a voucher market",
            desc: "Both markets charge a USD balance kept on the router. Top it up through the payment channels the region enables, such as DujiaoPay or Binance Pay, or buy voucher cards from other users on the voucher market. Balance can be spent, sent by email or issued as vouchers, but never withdrawn.",
          },
        ],
      },
      shareTitle: "Share Market",
      shareDesc:
        "Rent idle Claude, Codex or Gemini token capacity shared by someone else. Each seat has its own monthly price, usage cap and concurrency limit, and most paid seats start with a free trial.",
      clientTitle: "Client Market",
      clientDesc:
        "Rent a seller's online Client and its exit IP by the month, or list your own. Each renter gets an isolated workspace.",
      pickRegion: "Pick a region",
      open: "Open",
      stats: {
        onlineShares: "Online shares",
        listings: "Active listings",
      },
    },
    securityPage: {
      title: "Trust center",
      subtitle: "How TokenSwitch protects providers, consumers, and platform boundaries.",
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
    faqPage: {
      title: "FAQ",
      h1: "TokenSwitch FAQ",
      items: [
        {
          q: "How is this different from official Claude / Codex APIs?",
          a: "Consumers buy routed access to idle token capacity shared by a provider. Providers keep their accounts and keys on their own node; the network handles routing, metering and billing.",
        },
        {
          q: "Which providers are supported?",
          a: "Claude, Codex and Gemini are the three first-class app surfaces. Within those surfaces, tokenswitch-client also ships additional provider presets such as OpenRouter, Kimi, DeepSeek, NVIDIA, Ollama and others; exact support depends on the protocol and credential type. Check the client coverage documentation before promising a specific provider.",
        },
        {
          q: "Can I get banned for sharing?",
          a: "You are responsible for complying with upstream provider terms. TokenSwitch routes traffic but does not bypass provider policies.",
        },
        {
          q: "What is a free share?",
          a: "A share with freeAccess enabled: anyone signed in to the router can use it. A share is either freeAccess or listed on Share Market — never both.",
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
    slideNav: {
      label: "Slide navigation",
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
        "共享 Claude、Codex、Gemini 中闲置的 Token 额度。客户端和密钥留在你的 Linux 节点，Router 负责接入、计量与结算。",
      linuxNote: "客户端需要一台 Linux 主机（amd64 或 arm64）。",
      ctaJoin: "分享闲置 Token",
      ctaMarkets: "浏览市场",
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
      installAlt: "Linux 客户端节点通过安全隧道接入区域 Router 的插画",
      routeAlt: "请求经过 Router 抵达 Provider 客户端、反向隧道回传的插画",
      ecosystemAlt: "Client、Router 与 Share Market、Client Market 相互连接的插画",
      settlementAlt: "买家预付、确认交付、7 天结算期和余额入账的插画",
      securityAlt: "Provider 密钥留在受保护本地节点内的插画",
    },
    install: {
      badge: "install",
      linuxNote: "Linux（amd64 / arm64）一键安装。",
      region: "区域",
      email: "Owner 邮箱",
      emailPlaceholder: "you@example.com",
      password: "Web UI 密码",
      passwordPlaceholder: "设置登录密码",
      passwordHint: "用于你的 Provider 节点 Web UI 登录，不会发送给本网站。",
      copy: "复制安装命令",
      copied: "已复制",
      pasteHint: "到你的 Linux 服务器上粘贴运行。",
      unavailable: "该区域当前不可达，请换一个区域再安装。",
      incomplete: "填写邮箱与 Web UI 密码后即可生成命令。",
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
      title: "两个程序，两个市场",
      subtitle:
        "Client 持有凭据与隧道；Router 计量流量，并承载两个市场。",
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
        "请求从 Router 进入，密钥始终留在响应请求的 Provider 节点。",
      steps: [
        { bold: "分享。", text: "从客户端开放闲置 Token 额度。" },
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
        "买家用 Router 余额预付；只有确认交付的服务计入收入。",
      flow: ["买家预付", "确认交付", "7 天结算期", "计入余额"],
      breakdown:
        "7 天结算期后，扣除区域服务费的收入进入平台余额。余额可消费、转账或制成卡密；不支持提现到外部。",
      cta: "开始分享",
    },
    map: {
      title: "实时网络",
      subtitle: "点击区域节点，进入网络页探索。",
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
            desc: "你的 Claude、Codex、Gemini 凭据永远不离开跑 tokenswitch-client 的那台机器。Router 只通过隧道转发协议流量，不以明文保存任何上游 API key——因此单个 Region 被攻破也无法重放你的订阅。",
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
      title: "安装客户端",
      h1: "安装 TokenSwitch 客户端",
      explainer: {
        title: "安装前先看这些",
        items: [
          {
            title: "只支持 Linux，amd64 或 arm64",
            desc: "tokenswitch-client 是一个 Rust 单二进制，内嵌 Web UI，可以跑在 VPS、NAS 或家里的闲置机器上。桌面版已停用——macOS 和 Windows 上没有东西需要安装。",
          },
          {
            title: "安装时会问什么",
            desc: "Owner 邮箱、Web UI 密码和区域。邮箱把你的节点绑定到 Router 账号，用于 Share 访问和市场收入；密码只用于你自己的 Web UI 登录，永远不会发送到本网站。",
          },
          {
            title: "跑起来之后",
            desc: "添加 Claude、Codex、Gemini 供应商，把本地 CLI 指向节点的反向代理，然后可以选择开一个 Share 并挂出 Token 使用席位。不挂牌就不会对外公开。",
          },
        ],
      },
      subtitle:
        "TokenSwitch 客户端即 tokenswitch-client——带内嵌 Web UI 的 Linux Provider 运行时。桌面版已停用。",
      scriptTitle: "推荐：一键安装",
      scriptDesc: "请使用首页安装卡；或选好区域后按同样流程复制命令。",
      goInstall: "打开安装卡",
      binaryTitle: "Linux 二进制",
      binaryDesc: "无法使用安装脚本时，从 GitHub Releases 下载 amd64 / arm64 二进制。",
      version: "版本",
      downloadBtn: "下载",
      allReleases: "GitHub 全部版本",
      afterDownload: "安装后做什么？",
      paths: [
        { title: "自己用", desc: "把 Claude、Codex、Gemini CLI 指向你的 Provider 节点。" },
        { title: "分享给朋友", desc: "Free 或私有 Share，邮箱白名单控制。" },
        {
          title: "变现",
          desc: "在 Share Market 挂出闲置 Token 额度，或在 Client Market 出租在线的 Client。",
          href: "earn",
        },
      ],
    },
    earnPage: {
      title: "把闲置 AI Token 变成收入",
      h1: "用 TokenSwitch 把闲置 AI Token 变成收入",
      subtitle: "两样东西可以租出去：用不完的 AI Token 额度，或一台保持在线的 Client。",
      compareTitle: "选择变现模式",
      shareMarket: "Share Market",
      clientMarket: "Client Market",
      rows: {
        sell: {
          label: "租什么",
          share: "从你的 Share 中分配出的 Token 使用席位",
          client: "你在线的 Client，连同出口 IP 和地区",
        },
        billing: {
          label: "计费",
          share: "席位月租，买家用余额预付",
          client: "免费，或按月租金由买家用余额预付",
        },
        payout: {
          label: "收款",
          share: "已交付服务满 7 天后计入你的余额",
          client: "同样满 7 天后计入你的余额",
        },
        fee: {
          label: "平台服务费",
          share: "本区域设定的服务费（默认 10%）",
          client: "本区域设定的服务费（默认 10%）",
        },
        fit: {
          label: "适合",
          share: "手上 Claude / Codex / Gemini 的 Token 额度用不满",
          client: "有台 Client 常年在线，出口 IP 不错",
        },
      },
      steps: {
        title: "四步上手",
        items: [
          "在 Linux 主机上安装客户端（tokenswitch-client）。",
          "完成 setup，并在 Router 绑定 Owner 邮箱。",
          "创建 Share 并在 Share Market 挂出闲置 Token 额度，或把 Client 挂到 Client Market。",
          "在 Router 的 Provider 设置里查看已交付服务和收入。",
        ],
      },
    },
    marketsPage: {
      title: "市场",
      h1: "TokenSwitch 市场",
      subtitle: "两个租用市场，都由各区域的 Router 自己承载，共用一份平台余额。",
      explainer: {
        title: "市场之间的区别",
        items: [
          {
            title: "Share Market 租的是额度",
            desc: "一个 Share 可以把闲置 AI Token 额度拆成最多 20 个使用席位。每个席位有各自的月租、用量上限和并发上限；多数付费席位先送免费试用（默认 12 小时），买家可以先验证再付钱。",
          },
          {
            title: "Client Market 租的是在线 Client",
            desc: "一条挂牌就是卖家当前在线的一台 Client，标出实测出口 IP、地区和在线时长。租客在上面拿到独立工作区，添加自己的供应商账号；租期内卖家不能使用这台 Client。",
          },
          {
            title: "一份余额，外加卡密市场",
            desc: "两个市场都从 Router 上的美元余额扣款。可通过本区域开放的支付渠道充值（如 DujiaoPay、Binance Pay），也可以在卡密市场向其他用户买卡密。余额可以消费、按邮箱转账或制成卡密，但不能提现。",
          },
        ],
      },
      shareTitle: "Share Market",
      shareDesc:
        "租用他人分享的 Claude、Codex、Gemini 闲置 Token 额度。每个席位有各自的月租、用量上限和并发上限，多数付费席位先送免费试用。",
      clientTitle: "Client Market",
      clientDesc:
        "按月租用卖家在线的 Client 和它的出口 IP，或把自己的挂上去。每位租客都有独立工作区。",
      pickRegion: "选择区域",
      open: "打开",
      stats: {
        onlineShares: "在线 Share",
        listings: "活跃挂牌",
      },
    },
    securityPage: {
      title: "信任中心",
      subtitle: "TokenSwitch 如何保护 Provider、Consumer 与平台边界。",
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
    faqPage: {
      title: "常见问题",
      h1: "TokenSwitch 常见问题",
      items: [
        {
          q: "和直接用官方 API 有什么区别？",
          a: "消费者购买的是 Provider 共享出的闲置 Token 额度访问权。Provider 在自己的节点持有账号与密钥；网络负责路由、计量和计费。",
        },
        {
          q: "支持哪些 Provider？",
          a: "Claude、Codex、Gemini 是三个一类 App Surface。在这些 Surface 内，tokenswitch-client 还提供 OpenRouter、Kimi、DeepSeek、NVIDIA、Ollama 等更多 Provider 预设；具体支持取决于协议和凭据类型。承诺某个 Provider 前请查看 Client 覆盖文档。",
        },
        {
          q: "分享会被封号吗？",
          a: "你需自行遵守上游服务商条款。TokenSwitch 负责路由，不绕过服务商政策。",
        },
        {
          q: "什么是 Free Share？",
          a: "开启了 freeAccess 的 Share，任何登录 Router 的用户都能用。一个 Share 要么 freeAccess，要么挂到 Share Market，二者互斥。",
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
    slideNav: {
      label: "幻灯片导航",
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
        "Claude、Codex、Gemini の遊休トークン容量を TokenSwitch で共有できます。クライアントとキーは Linux ノードに残り、Router がアクセス、計測、決済を担当します。",
      linuxNote: "クライアントには Linux ホスト（amd64 または arm64）が必要です。",
      ctaJoin: "遊休トークンを共有",
      ctaMarkets: "マーケットを見る",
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
      installAlt: "Linux クライアントノードが安全なトンネルでリージョン Router に接続するイラスト",
      routeAlt: "リクエストが Router を通って Provider クライアントへ進み、リバーストンネルが戻るイラスト",
      ecosystemAlt: "Client と Router が Share Market・Client Market とつながるイラスト",
      settlementAlt: "購入者の前払い、提供確認、7 日間の保留、残高入金を示すイラスト",
      securityAlt: "Provider のキーが保護されたローカルノード内に残るイラスト",
    },
    install: {
      badge: "install",
      linuxNote: "Linux（amd64 / arm64）ワンラインインストール。",
      region: "リージョン",
      email: "オーナーメール",
      emailPlaceholder: "you@example.com",
      password: "Web UI パスワード",
      passwordPlaceholder: "パスワードを設定",
      passwordHint: "プロバイダーノードの Web UI ログイン用。このサイトには送信されません。",
      copy: "インストールコマンドをコピー",
      copied: "コピー済み",
      pasteHint: "Linux サーバーに貼り付けて実行してください。",
      unavailable: "このリージョンは現在到達できません。別のリージョンを選んでください。",
      incomplete: "メールアドレスと Web UI パスワードを入力するとコマンドが生成されます。",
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
      title: "2 つのプログラム、2 つのマーケット",
      subtitle:
        "Client は認証情報とトンネルを保持し、Router はトラフィックを計測して 2 つのマーケットを動かします。",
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
        "リクエストは Router から入り、キーは応答するプロバイダーノードに残ります。",
      steps: [
        {
          bold: "共有。",
          text: "使っていないトークン容量をクライアントから開放。",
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
        "購入者は Router 残高から前払い。確認できた提供分だけが収益になります。",
      flow: ["購入者が前払い", "提供を確認", "7 日間の精算期間", "残高に入金"],
      breakdown:
        "7 日間の保留後、リージョン手数料を差し引いた収益が残高に入ります。残高は支払い、送金、バウチャー化に使えますが、外部への出金はできません。",
      cta: "共有を始める",
    },
    map: {
      title: "ライブネットワーク",
      subtitle: "リージョンノードをクリックしてネットワークを探索。",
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
      title: "クライアントをインストール",
      h1: "TokenSwitch クライアントをインストール",
      explainer: {
        title: "インストール前に",
        items: [
          {
            title: "Linux のみ、amd64 か arm64",
            desc: "tokenswitch-client は Web UI を内蔵した Rust の単一バイナリです。VPS、NAS、自宅の余ったマシンで動きます。デスクトップ版は終了しており、macOS や Windows にインストールするものはありません。",
          },
          {
            title: "セットアップで聞かれること",
            desc: "オーナーのメール、Web UI のパスワード、リージョンです。メールはノードを Router アカウントに紐づけ、Share アクセスとマーケット収益に使われます。パスワードはご自身の Web UI ログイン専用で、本サイトに送信されることはありません。",
          },
          {
            title: "起動した後は",
            desc: "Claude / Codex / Gemini のプロバイダーを追加し、ローカル CLI をノードのリバースプロキシに向け、必要なら Share を開いて席を出品します。出品するまで公開はされません。",
          },
        ],
      },
      subtitle:
        "TokenSwitch クライアントは tokenswitch-client——組み込み Web UI 付き Linux プロバイダーランタイムです。デスクトップ版は終了しました。",
      scriptTitle: "推奨：ワンラインインストール",
      scriptDesc: "ホームページのインストールカードを使うか、同じ手順でコマンドをコピー。",
      goInstall: "インストールカードを開く",
      binaryTitle: "Linux バイナリ",
      binaryDesc: "インストールスクリプトを使えない場合は GitHub Releases から amd64 / arm64 バイナリを取得。",
      version: "バージョン",
      downloadBtn: "ダウンロード",
      allReleases: "GitHub の全リリース",
      afterDownload: "次は？",
      paths: [
        { title: "個人利用", desc: "Claude、Codex、Gemini CLI をプロバイダーノードに向ける。" },
        { title: "友人と共有", desc: "Free またはプライベート Share、メールホワイトリスト。" },
        {
          title: "収益化",
          desc: "Share Market に遊休トークン容量を、または Client Market にオンラインの Client を出品。",
          href: "earn",
        },
      ],
    },
    earnPage: {
      title: "遊休 AI トークンを収益に",
      h1: "TokenSwitch で遊休 AI トークンを収益に",
      subtitle: "貸せるものは 2 つ：使い切れない AI トークン容量か、オンラインに保っている Client。",
      compareTitle: "モデルを選ぶ",
      shareMarket: "Share Market",
      clientMarket: "Client Market",
      rows: {
        sell: {
          label: "貸すもの",
          share: "自分の Share から割り当てたトークン利用席",
          client: "オンラインの Client（出口 IP とリージョン付き）",
        },
        billing: {
          label: "課金",
          share: "席の月額、購入者の残高から前払い",
          client: "無料、または月額を購入者の残高から前払い",
        },
        payout: {
          label: "支払い",
          share: "提供済みサービス分が 7 日後に残高へ入金",
          client: "同じく 7 日後に残高へ入金",
        },
        fee: {
          label: "手数料",
          share: "リージョンのサービス手数料（既定 10%）",
          client: "リージョンのサービス手数料（既定 10%）",
        },
        fit: {
          label: "向いている人",
          share: "Claude / Codex / Gemini のトークン容量が余っている",
          client: "出口 IP の良い Client を常時オンラインにしている",
        },
      },
      steps: {
        title: "4 ステップで開始",
        items: [
          "Linux ホストにクライアント（tokenswitch-client）をインストール。",
          "セットアップを完了し、Router でオーナーメールを紐付け。",
          "Share を作成して Share Market に遊休トークン容量を出品、または Client を Client Market に出品。",
          "Router のプロバイダー設定で提供済みサービスと収益を確認。",
        ],
      },
    },
    marketsPage: {
      title: "マーケット",
      h1: "TokenSwitch マーケット",
      subtitle: "2 つのレンタルマーケット。どちらも各リージョンの Router が提供し、1 つのプラットフォーム残高で支払います。",
      explainer: {
        title: "マーケットの違い",
        items: [
          {
            title: "Share Market が貸すのは枠",
            desc: "Share は遊休 AI トークン容量を最大 20 の利用席に分けます。席ごとに月額・利用上限・同時実行上限があり、有料席の多くは無料トライアル（既定 12 時間）付き。買い手は支払う前に容量を試せます。",
          },
          {
            title: "Client Market が貸すのは稼働中の Client",
            desc: "リスティングは売り手の今オンラインの Client で、実測の出口 IP、リージョン、稼働時間が表示されます。借り手は独立したワークスペースで自分のプロバイダーアカウントを追加し、レンタル中は売り手もその Client を使えません。",
          },
          {
            title: "残高は 1 つ、そしてバウチャーマーケット",
            desc: "どちらのマーケットも Router 上の USD 残高から支払います。リージョンが開放している決済チャネル（DujiaoPay、Binance Pay など）でチャージするか、バウチャーマーケットで他のユーザーからカードを購入します。残高は支払い、メール送金、カード化に使えますが、出金はできません。",
          },
        ],
      },
      shareTitle: "Share Market",
      shareDesc:
        "他の人が共有する Claude / Codex / Gemini の遊休トークン容量を借りる。席ごとに月額・利用上限・同時実行上限があり、有料席の多くは無料トライアル付き。",
      clientTitle: "Client Market",
      clientDesc:
        "売り手のオンライン Client を出口 IP ごと月単位で借りる、または自分の Client を出品する。借り手ごとに独立したワークスペースが用意されます。",
      pickRegion: "リージョンを選択",
      open: "開く",
      stats: {
        onlineShares: "オンライン Share",
        listings: "アクティブリスティング",
      },
    },
    securityPage: {
      title: "トラストセンター",
      subtitle: "TokenSwitch がプロバイダー、利用者、プラットフォーム境界をどう保護するか。",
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
    faqPage: {
      title: "FAQ",
      h1: "TokenSwitch よくある質問",
      items: [
        {
          q: "公式 Claude / Codex API との違いは？",
          a: "利用者はプロバイダーが共有する遊休トークン容量へのルーティングアクセスを購入します。プロバイダーはノード上にアカウントとキーを保持し、ネットワークがルーティング・計測・課金を担当します。",
        },
        {
          q: "対応プロバイダーは？",
          a: "Claude、Codex、Gemini が 3 つの第一級アプリ Surface です。その中で tokenswitch-client は OpenRouter、Kimi、DeepSeek、NVIDIA、Ollama などの追加プリセットも提供します。正確な対応はプロトコルと認証タイプ依存なので、案内前に Client のカバレッジ文書を確認してください。",
        },
        {
          q: "共有で BAN される？",
          a: "上流プロバイダー規約の遵守は自己責任。TokenSwitch はトラフィックをルーティングするだけで、ポリシー回避はしません。",
        },
        {
          q: "Free Share とは？",
          a: "freeAccess を有効にした Share で、Router にサインインした誰もが利用できます。Share は freeAccess か Share Market 出品かのどちらか一方のみです。",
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
    slideNav: {
      label: "スライドナビゲーション",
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
