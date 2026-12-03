import type { Locale } from "./types";

export type Dict = (typeof dict)[Locale];

const dict = {
  en: {
    brand: "TokenSwitch",
    tagline: "The network for shared AI subscriptions",
    nav: {
      network: "Network",
      markets: "Markets",
      earn: "Earn",
      docs: "Docs",
      getStarted: "Start earning",
      github: "GitHub",
      telegram: "Telegram",
      x: "X",
    },
    hero: {
      title: "TokenSwitch — share your AI. Power the network.",
      subtitle:
        "Run the TokenSwitch client on a Linux server, open a share, and monetize idle Claude, Codex & Gemini access — or buy routed usage on the markets.",
      linuxNote: "Providers need a Linux host (amd64 or arm64).",
      ctaJoin: "Join the network",
      ctaMarkets: "I'm a user — browse markets",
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
      regions: "Official regions",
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
        "Tokens routed across official regions in the last 24 hours, summed from each router's public usage feed.",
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
      title: "Two programs, one network",
      subtitle:
        "TokenSwitch is the ecosystem brand. Providers run tokenswitch-client; every region runs tokenswitch-router, which hosts both markets.",
      client: {
        title: "Client",
        desc: "Linux provider runtime with Web UI — manage providers, shares, and tunnels.",
        cta: "Install",
      },
      router: {
        title: "Router",
        desc: "Global edge routing, SSH tunnels, share access control — and both markets.",
        cta: "Network",
      },
      shareMarket: {
        title: "Share Market",
        desc: "Rent a carpool seat on someone's subscription. Paid seats start with 12 free hours.",
        cta: "Browse listings",
      },
      clientMarket: {
        title: "Client Market",
        desc: "Rent out an idle Linux host, or rent one with the client already installed.",
        cta: "Browse hosts",
      },
    },
    howItWorks: {
      title: "How the network works",
      subtitle:
        "Providers run the client on a server they control. Routers route traffic and host the markets — upstream keys stay on your provider node.",
      steps: [
        {
          bold: "Share.",
          text: "Install the client, register to a router, and open an outbound SSH tunnel.",
        },
        {
          bold: "Route.",
          text: "Public requests hit a subdomain on the router and proxy back through the tunnel.",
        },
        {
          bold: "Earn.",
          text: "List a carpool seat on Share Market, or a spare host on Client Market.",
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
      title: "How a provider gets paid",
      subtitle:
        "The platform never touches the money. You set a daily price, the router meters healthy service time, and the buyer pays you directly.",
      flow: ["Daily price", "Healthy hours", "Invoice", "Paid to you"],
      breakdown:
        "No custody, no commission, no withdrawal queue — 100% of the invoice is yours. The first 12 healthy hours of every paid seat are free to the buyer, and time the router could not confirm is never billed.",
      cta: "Start earning",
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
      community: "Independent community routers",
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
            desc: "An owner email, a Web UI password and a region. The email binds your node to the router for invoices and share access. The password is only for your own Web UI login and is never sent to this website.",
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
          desc: "List a carpool seat on Share Market, or a spare host on Client Market.",
          href: "earn",
        },
      ],
    },
    earnPage: {
      title: "Earn from your subscriptions",
      h1: "Earn from your subscriptions with TokenSwitch",
      subtitle: "Two things you can rent out: spare subscription capacity, or a spare Linux host.",
      compareTitle: "Choose your model",
      shareMarket: "Share Market",
      clientMarket: "Client Market",
      rows: {
        sell: {
          label: "What you rent out",
          share: "A carpool seat on a share you own",
          client: "An idle Linux host the router installs onto",
        },
        billing: {
          label: "Billing",
          share: "Your daily seat price × healthy service hours",
          client: "Your daily host price, on the same account",
        },
        payout: {
          label: "Payout",
          share: "Buyer pays you directly; you confirm receipt",
          client: "Same credit account, same direct payment",
        },
        fee: {
          label: "Platform fee",
          share: "None — no custody, no commission",
          client: "None — no custody, no commission",
        },
        fit: {
          label: "Best for",
          share: "You have Claude / Codex / Gemini capacity to spare",
          client: "You have a Linux box sitting idle",
        },
      },
      steps: {
        title: "Get started in four steps",
        items: [
          "Install the client (tokenswitch-client) on a Linux host.",
          "Complete setup and bind your owner email on the router.",
          "Add your payment details, then create a share and list a seat.",
          "Track healthy service time and invoices on the router dashboard.",
        ],
      },
    },
    marketsPage: {
      title: "Markets",
      h1: "TokenSwitch markets",
      subtitle: "Two markets, both hosted by the router in every region.",
      explainer: {
        title: "How the two markets differ",
        items: [
          {
            title: "Share Market rents capacity",
            desc: "A share is one subscription account with up to 20 carpool seats on it. Each seat carries its own daily price, token ceiling and concurrency limit, and the first 12 healthy service hours are free — so a buyer can verify a seat before paying for it.",
          },
          {
            title: "Client Market rents hardware",
            desc: "A listing is an idle Linux host. The router installs tokenswitch-client on it and registers it for the renter, who then adds their own provider accounts. It is capacity you bring yourself, running on someone else's box.",
          },
          {
            title: "No custody, no commission",
            desc: "Buyers pay owners directly and confirm receipt. TokenSwitch never holds funds, never resells API keys and takes no platform fee — the markets only match, price and meter.",
          },
        ],
      },
      shareTitle: "Share Market",
      shareDesc:
        "Rent a carpool seat on someone's Claude, Codex or Gemini subscription. Each seat has its own daily price, token limit and concurrency limit — and the first 12 healthy hours are free.",
      clientTitle: "Client Market",
      clientDesc:
        "Rent a Linux host with the client already installed, or list one of your own. The router installs and registers it for you.",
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
      provider: {
        title: "Provider",
        items: [
          "Upstream API keys stay on your client node — never sent to a market or to this website.",
          "Shares sync metadata only — the router stores the subdomain and the grant list, not secrets.",
          "No custody and no commission: the buyer pays you directly and you confirm receipt.",
        ],
      },
      consumer: {
        title: "Consumer",
        items: [
          "You call the router with your own user API token, scoped to share:invoke.",
          "You are billed for healthy service time only — unavailable and unverifiable time is never charged.",
          "Share Market: access is granted only after the owner confirms your payment.",
        ],
      },
      platform: {
        title: "Platform boundary",
        items: [
          "Neither market holds funds, verifies transfers, or guarantees refunds.",
          "The router is the trust boundary for routing and access — not a payment processor.",
          "An invoice freezes the supplier's payment details and the FX rate at issue time.",
        ],
      },
    },
    faqPage: {
      title: "FAQ",
      h1: "TokenSwitch FAQ",
      items: [
        {
          q: "How is this different from official Claude / Codex APIs?",
          a: "Consumers buy routed access to a provider's share. Providers keep their subscriptions and keys on their own node; the network handles routing, metering and invoicing.",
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
          a: "The platform never holds it. Each buyer–supplier pair has a USD credit account; when an invoice is issued the buyer pays you offline and declares it, and you confirm receipt. No commission, no withdrawal queue.",
        },
        {
          q: "How does Share Market carpool work?",
          a: "A listing can offer up to 20 seats, each with its own daily price, token limit and concurrency limit. There is no formation window — a paid seat starts with 12 free hours of healthy service, and access is granted once the owner confirms payment.",
        },
        {
          q: "Does Share Market hold my money?",
          a: "No. Buyers pay owners directly. The platform only grants router access after the owner confirms payment, and suspends service if an invoice goes unpaid.",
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
    a11y: { skipToContent: "Skip to content", menu: "Open menu", closeMenu: "Close menu" },
  },
  zh: {
    brand: "TokenSwitch",
    tagline: "共享 AI 订阅的全球网络",
    nav: {
      network: "网络",
      markets: "市场",
      earn: "变现",
      docs: "文档",
      getStarted: "开始变现",
      github: "GitHub",
      telegram: "Telegram",
      x: "X",
    },
    hero: {
      title: "TokenSwitch —— 分享你的 AI，驱动全球网络",
      subtitle:
        "在 Linux 服务器上运行 TokenSwitch 客户端、开启 Share，把闲置的 Claude / Codex / Gemini 变现——或在市场购买路由用量。",
      linuxNote: "Provider 需要一台 Linux 主机（amd64 或 arm64）。",
      ctaJoin: "接入网络，开始变现",
      ctaMarkets: "我是使用者，去市场",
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
      regions: "官方区域",
      servers: "节点",
      connections: "连接",
      shares: "在线 Share",
      live: "实时",
      snapshot: "快照",
      explore: "查看网络",
    },
    usage: {
      title: "24 小时 Token 用量",
      subtitle: "过去 24 小时官方区域路由的 Token 总量，来自各 Router 的公开用量出口。",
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
      title: "两个程序，一张网",
      subtitle:
        "TokenSwitch 是生态品牌。供应商跑 tokenswitch-client；每个区域跑 tokenswitch-router，两个市场都内建在它里面。",
      client: {
        title: "Client",
        desc: "Linux Provider 运行时 + Web UI：管理供应商、Share 与隧道。",
        cta: "安装",
      },
      router: {
        title: "Router",
        desc: "全球边缘路由、SSH 隧道、Share 访问控制——两个市场也在这里。",
        cta: "网络",
      },
      shareMarket: {
        title: "Share Market",
        desc: "租别人订阅上的一个拼车位。付费位前 12 小时免费。",
        cta: "浏览挂牌",
      },
      clientMarket: {
        title: "Client Market",
        desc: "把闲置 Linux 主机租出去，或租一台装好客户端的机器。",
        cta: "浏览主机",
      },
    },
    howItWorks: {
      title: "网络如何运作",
      subtitle:
        "Provider 在自己控制的服务器上运行客户端；Router 路由流量、也承载两个市场——上游密钥只留在你的 Provider 节点。",
      steps: [
        { bold: "分享。", text: "安装客户端，注册到 Router，并打开出站 SSH 隧道。" },
        { bold: "路由。", text: "公网请求命中 Router 子域，经隧道回传到你的节点。" },
        { bold: "变现。", text: "在 Share Market 挂一个拼车位，或在 Client Market 出租闲置主机。" },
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
      title: "供应商怎么收到钱",
      subtitle:
        "平台不经手资金。你定每日价格，Router 只按观测到的健康服务时长计费，买家直接付给你。",
      flow: ["每日价格", "健康服务时长", "出账", "买家直付"],
      breakdown:
        "不托管、不抽成、不排队提现——账单金额 100% 归你。每个付费位前 12 小时健康时长对买家免费；Router 无法确认的时间一律不计费。",
      cta: "开始变现",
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
      community: "独立运营的社区 Router",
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
            desc: "Owner 邮箱、Web UI 密码和区域。邮箱用于把你的节点绑定到 Router，处理账单和 Share 访问；密码只用于你自己的 Web UI 登录，永远不会发送到本网站。",
          },
          {
            title: "跑起来之后",
            desc: "添加 Claude、Codex、Gemini 供应商，把本地 CLI 指向节点的反向代理，然后可以选择开一个 Share 并挂出拼车位。不挂牌就不会对外公开。",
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
          desc: "在 Share Market 挂拼车位，或在 Client Market 出租闲置主机。",
          href: "earn",
        },
      ],
    },
    earnPage: {
      title: "把订阅变成收入",
      h1: "用 TokenSwitch 把订阅变成收入",
      subtitle: "两样东西可以租出去：闲置的订阅额度，或闲置的 Linux 主机。",
      compareTitle: "选择变现模式",
      shareMarket: "Share Market",
      clientMarket: "Client Market",
      rows: {
        sell: {
          label: "租什么",
          share: "你自己 Share 上的一个拼车位",
          client: "一台闲置 Linux 主机，由 Router 自动装好客户端",
        },
        billing: {
          label: "计费",
          share: "位子每日价格 × 健康服务时长",
          client: "主机每日价格，走同一本账",
        },
        payout: {
          label: "收款",
          share: "买家直接付给你，你确认到账",
          client: "同一本赊账账户，同样线下直付",
        },
        fee: {
          label: "抽成",
          share: "没有——不托管、不抽成",
          client: "没有——不托管、不抽成",
        },
        fit: {
          label: "适合",
          share: "手上 Claude / Codex / Gemini 额度用不满",
          client: "手上有台 Linux 机器闲着",
        },
      },
      steps: {
        title: "四步上手",
        items: [
          "在 Linux 主机上安装客户端（tokenswitch-client）。",
          "完成 setup，并在 Router 绑定 Owner 邮箱。",
          "填好收款资料，创建 Share 并挂出拼车位。",
          "在 Router Dashboard 查看健康服务时长与账单。",
        ],
      },
    },
    marketsPage: {
      title: "市场",
      h1: "TokenSwitch 市场",
      subtitle: "两个市场，都由各区域的 Router 自己承载。",
      explainer: {
        title: "两个市场的区别",
        items: [
          {
            title: "Share Market 租的是额度",
            desc: "一个 Share 就是一个订阅账号，上面最多开 20 个拼车位。每个位子有各自的日价、Token 上限和并发上限，前 12 小时健康服务时间免费——买家可以先验证再付钱。",
          },
          {
            title: "Client Market 租的是机器",
            desc: "一条挂牌就是一台闲置 Linux 主机。Router 会在上面装好 tokenswitch-client 并替租客完成注册，租客再添加自己的供应商账号。额度是你自己带的，只是跑在别人的机器上。",
          },
          {
            title: "不托管资金，不抽成",
            desc: "买家直接付给 Owner 并确认收款。TokenSwitch 不托管资金、不转卖 API key、不收平台费——市场只负责撮合、定价和计量。",
          },
        ],
      },
      shareTitle: "Share Market",
      shareDesc:
        "在别人的 Claude、Codex、Gemini 订阅上租一个拼车位。每个位子有各自的日价、Token 上限和并发上限，前 12 小时健康服务时间免费。",
      clientTitle: "Client Market",
      clientDesc:
        "租一台已经装好客户端的 Linux 主机，或把自己的闲置主机挂上去。安装与注册由 Router 自动完成。",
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
      provider: {
        title: "Provider",
        items: [
          "上游 API Key 只留在你的客户端节点——不会发给市场或本网站。",
          "Share 仅同步元数据——Router 只存子域和授权名单，不存密钥。",
          "不托管、不抽成：买家直接付给你，你自己确认到账。",
        ],
      },
      consumer: {
        title: "Consumer",
        items: [
          "用你自己的 Router 用户 API Token 调用，权限范围限定为 share:invoke。",
          "只按健康服务时间计费——不可用和无法确认的时间不计费。",
          "Share Market：Owner 确认收款后才授予访问权。",
        ],
      },
      platform: {
        title: "平台边界",
        items: [
          "两个市场都不托管资金、不验证转账、不担保退款。",
          "Router 是路由与访问控制的信任边界——不是支付处理方。",
          "开票时会冻结供应商的收款资料和汇率，事后改动不影响已开账单。",
        ],
      },
    },
    faqPage: {
      title: "常见问题",
      h1: "TokenSwitch 常见问题",
      items: [
        {
          q: "和直接用官方 API 有什么区别？",
          a: "消费者购买的是到 Provider Share 的路由访问。Provider 在自己的节点持有订阅与密钥；网络负责路由、计量和开票。",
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
          a: "平台不经手。每一对「买家 × 供应商」有一本美元赊账账户；开票后买家线下付款并申报，你确认到账即可。没有抽成，也没有提现排队。",
        },
        {
          q: "Share Market 拼车规则？",
          a: "一个挂牌最多 20 个席位，每个席位有各自的日价、Token 上限和并发上限。没有成团窗口——付费席位自带 12 小时免费健康服务时间，Owner 确认收款后授予访问权。",
        },
        {
          q: "Share Market 会托管我的钱吗？",
          a: "不会。买家直接付给 Owner。平台只在 Owner 确认收款后授予 Router 访问权；账单逾期未付则暂停服务。",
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
    a11y: { skipToContent: "跳到主要内容", menu: "打开菜单", closeMenu: "关闭菜单" },
  },
  ja: {
    brand: "TokenSwitch",
    tagline: "共有 AI サブスクリプションのグローバルネットワーク",
    nav: {
      network: "ネットワーク",
      markets: "マーケット",
      earn: "収益化",
      docs: "ドキュメント",
      getStarted: "収益化を始める",
      github: "GitHub",
      telegram: "Telegram",
      x: "X",
    },
    hero: {
      title: "TokenSwitch — AI を共有し、ネットワークを動かす",
      subtitle:
        "Linux サーバーで TokenSwitch クライアントを動かし Share を開いて、遊休の Claude / Codex / Gemini を収益化——またはマーケットでルーティング利用量を購入。",
      linuxNote: "プロバイダーには Linux ホスト（amd64 または arm64）が必要です。",
      ctaJoin: "ネットワークに参加",
      ctaMarkets: "利用者です — マーケットへ",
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
      regions: "公式リージョン",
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
        "過去24時間に公式リージョンでルーティングされたトークンの合計。各 Router の公開使用量フィードを集計しています。",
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
      title: "2 つのプログラム、1 つのネットワーク",
      subtitle:
        "TokenSwitch はエコシステムブランド。プロバイダーは tokenswitch-client を、各リージョンは 2 つのマーケットを内蔵した tokenswitch-router を実行します。",
      client: {
        title: "Client",
        desc: "Linux プロバイダーランタイム + Web UI。プロバイダー、Share、トンネルを管理。",
        cta: "インストール",
      },
      router: {
        title: "Router",
        desc: "グローバルエッジルーティング、SSH トンネル、Share アクセス制御——2 つのマーケットもここに。",
        cta: "ネットワーク",
      },
      shareMarket: {
        title: "Share Market",
        desc: "他人のサブスクの相乗り席を借りる。有料席は最初の 12 時間が無料。",
        cta: "リスティングを見る",
      },
      clientMarket: {
        title: "Client Market",
        desc: "遊休 Linux ホストを貸す、またはクライアント導入済みのホストを借りる。",
        cta: "ホストを見る",
      },
    },
    howItWorks: {
      title: "ネットワークの仕組み",
      subtitle:
        "プロバイダーは自分が制御するサーバーでクライアントを実行。Router はトラフィックをルーティングし、2 つのマーケットも動かします——上流キーはプロバイダーノードに留まります。",
      steps: [
        {
          bold: "共有。",
          text: "クライアントをインストールし、Router に登録して出方向 SSH トンネルを開く。",
        },
        {
          bold: "ルート。",
          text: "公開リクエストは Router サブドメインに当たり、トンネル経由でノードへプロキシ。",
        },
        {
          bold: "収益。",
          text: "Share Market に相乗り席を、または Client Market に遊休ホストを出品する。",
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
      title: "プロバイダーへの支払い",
      subtitle:
        "プラットフォームは資金に一切触れません。日額を設定し、Router が健全なサービス時間のみを計測し、購入者が直接支払います。",
      flow: ["日額", "健全な稼働時間", "請求", "直接受け取り"],
      breakdown:
        "保管なし、手数料なし、出金待ちなし——請求額は 100% あなたのものです。有料席は最初の 12 健全時間が購入者に無料で、Router が確認できなかった時間は課金されません。",
      cta: "収益化を始める",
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
      community: "コミュニティ運営の Router",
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
            desc: "オーナーのメール、Web UI のパスワード、リージョンです。メールは請求と Share アクセスのためにノードを Router に紐づけます。パスワードはご自身の Web UI ログイン専用で、本サイトに送信されることはありません。",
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
          desc: "Share Market に相乗り席を、または Client Market に遊休ホストを出品。",
          href: "earn",
        },
      ],
    },
    earnPage: {
      title: "サブスクを収益に",
      h1: "TokenSwitch でサブスクを収益に",
      subtitle: "貸せるものは 2 つ：遊休のサブスク枠か、遊休の Linux ホスト。",
      compareTitle: "モデルを選ぶ",
      shareMarket: "Share Market",
      clientMarket: "Client Market",
      rows: {
        sell: {
          label: "貸すもの",
          share: "自分の Share の相乗り席",
          client: "Router が自動導入する遊休 Linux ホスト",
        },
        billing: {
          label: "課金",
          share: "席の日額 × 健全なサービス時間",
          client: "ホストの日額、同じ口座で合算",
        },
        payout: {
          label: "支払い",
          share: "購入者が直接支払い、あなたが入金確認",
          client: "同じ与信口座、同じ直接支払い",
        },
        fee: {
          label: "手数料",
          share: "なし——保管も手数料もなし",
          client: "なし——保管も手数料もなし",
        },
        fit: {
          label: "向いている人",
          share: "Claude / Codex / Gemini の枠が余っている",
          client: "Linux マシンが遊んでいる",
        },
      },
      steps: {
        title: "4 ステップで開始",
        items: [
          "Linux ホストにクライアント（tokenswitch-client）をインストール。",
          "セットアップを完了し、Router でオーナーメールを紐付け。",
          "受取情報を登録し、Share を作成して席を出品。",
          "Router ダッシュボードで健全なサービス時間と請求を確認。",
        ],
      },
    },
    marketsPage: {
      title: "マーケット",
      h1: "TokenSwitch マーケット",
      subtitle: "2 つのマーケット、どちらも各リージョンの Router が自ら提供。",
      explainer: {
        title: "2 つのマーケットの違い",
        items: [
          {
            title: "Share Market が貸すのは枠",
            desc: "Share とは 1 つのサブスクアカウントで、その上に最大 20 の相乗り席を開けます。席ごとに日額・トークン上限・同時実行上限があり、最初の 12 時間の健全なサービス時間は無料。買い手は支払う前に席を検証できます。",
          },
          {
            title: "Client Market が貸すのはマシン",
            desc: "リスティングは遊休の Linux ホストです。Router が tokenswitch-client を導入し借り手のために登録まで行い、借り手は自分のプロバイダーアカウントを追加します。枠は自分で持ち込み、他人のマシンで動かす形です。",
          },
          {
            title: "資金を預からず、手数料も取らない",
            desc: "買い手はオーナーに直接支払い、受領を確認します。TokenSwitch は資金を預からず、API キーを転売せず、プラットフォーム手数料も取りません。マーケットはマッチング・価格・計測だけを担います。",
          },
        ],
      },
      shareTitle: "Share Market",
      shareDesc:
        "他人の Claude / Codex / Gemini サブスクの相乗り席を借りる。席ごとに日額・トークン上限・同時実行上限があり、最初の 12 時間の健全なサービス時間は無料。",
      clientTitle: "Client Market",
      clientDesc:
        "クライアント導入済みの Linux ホストを借りる、または自分の遊休ホストを出品する。導入と登録は Router が自動で行います。",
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
      provider: {
        title: "プロバイダー",
        items: [
          "上流 API キーはクライアントノードに留まり、マーケットや本サイトには送られません。",
          "Share はメタデータのみ同期——Router はサブドメインと許可リストのみ保存し、秘密情報は持ちません。",
          "非保管・手数料なし：購入者があなたに直接支払い、入金確認もあなたが行います。",
        ],
      },
      consumer: {
        title: "利用者",
        items: [
          "自分の Router ユーザー API トークン（スコープは share:invoke）で呼び出します。",
          "課金対象は健全なサービス時間のみ——利用不可・確認不能な時間は課金されません。",
          "Share Market：オーナーが支払い確認後にアクセス付与。",
        ],
      },
      platform: {
        title: "プラットフォーム境界",
        items: [
          "どちらのマーケットも資金を預からず、送金を検証せず、返金を保証しません。",
          "Router はルーティングとアクセス制御の信頼境界——決済処理者ではありません。",
          "請求書の発行時点で、供給者の受取情報と為替レートが固定されます。",
        ],
      },
    },
    faqPage: {
      title: "FAQ",
      h1: "TokenSwitch よくある質問",
      items: [
        {
          q: "公式 Claude / Codex API との違いは？",
          a: "利用者はプロバイダー Share へのルーティングアクセスを購入します。プロバイダーはノード上にサブスクとキーを保持し、ネットワークがルーティング・計測・請求を担当します。",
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
          a: "プラットフォームは一切預かりません。購入者と供給者のペアごとに USD の与信口座があり、請求書が発行されたら購入者がオフラインで支払って申告し、あなたが入金を確認します。手数料も出金待ちもありません。",
        },
        {
          q: "Share Market の相乗りは？",
          a: "1 つのリスティングで最大 20 席、席ごとに日額・トークン上限・同時実行上限を設定できます。成約ウィンドウはなく、有料席には 12 時間の無料の健全なサービス時間が付き、オーナーの支払い確認後にアクセスが付与されます。",
        },
        {
          q: "Share Market はお金を預かる？",
          a: "いいえ。購入者はオーナーに直接支払います。プラットフォームはオーナーの確認後に Router のアクセスを付与するだけで、請求が未払いならサービスを一時停止します。",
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
    a11y: { skipToContent: "本文へスキップ", menu: "メニューを開く", closeMenu: "メニューを閉じる" },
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
