/**
 * APPROVED TGS Website Text Pack & Sitemap (30 Oct 2026). Single source of
 * truth for public copy: verbatim, in approved order. Do not rewrite,
 * shorten, reorder or add. Internal approval controls from the pack are kept
 * as `hold` notes and are never rendered as public copy.
 *
 * Items with a `hold` render in development/staging (marked "Pending
 * approval") and are hidden in production until cleared. See `showHeld`.
 */

export type PillarSlug =
  | "cloud-data-centre"
  | "cybersecurity"
  | "iot-digital-services"
  | "network-enterprise-connectivity"
  | "interactions-voice-messaging";

export type SolutionSlug =
  | "mobile-operators"
  | "enterprises"
  | "governments-institutions"
  | "wholesale-aggregators";

export type UseCaseSlug =
  | "grow-international-revenue"
  | "modernize-customer-engagement"
  | "secure-messaging-traffic"
  | "scale-across-markets"
  | "build-resilient-infrastructure"
  | "launch-new-digital-services";

/** Show held (not yet cleared) items: on in dev/staging, off in production. */
export const showHeld =
  process.env.NEXT_PUBLIC_SHOW_HELD_CONTENT === "true" ||
  process.env.NODE_ENV !== "production";

/** Telecel brand platform: used once, as the closing brand idea (pack p.16). */
export const BRAND_IDEA = "Connecting Energies";

/** Approved pillar order: voice and messaging intentionally last. */
export const PILLAR_ORDER: readonly PillarSlug[] = [
  "cloud-data-centre",
  "cybersecurity",
  "iot-digital-services",
  "network-enterprise-connectivity",
  "interactions-voice-messaging",
];

// ——— 1. Home ———

export const HOME = {
  hero: {
    eyebrow: "TELECEL GLOBAL",
    headline:
      "One managed platform for international connectivity and digital services.",
    subline:
      "Built for mobile operators and enterprises ready to grow international revenue, scale across markets and create more value for subscribers and customers.",
    serviceLine:
      "Cloud, data centers, cybersecurity, IoT, enterprise connectivity, voice and messaging.",
    primaryCta: "Explore Services",
    secondaryCta: "Talk to Sales",
  },
  challenge: {
    headline: "Move faster with one accountable technology partner.",
    body: "Complex supplier ecosystems slow launches, fragment visibility and dilute accountability. Telecel Global brings international connectivity and digital services into one managed relationship, helping your teams move from opportunity to execution with greater speed, clarity and control.",
  },
  pillars: {
    title: "International capability. One managed experience.",
    items: {
      "cloud-data-centre": {
        copy: "Modernize infrastructure through managed cloud, professional services, public and private cloud, colocation and data centre solutions.",
        cta: "Explore Cloud",
      },
      cybersecurity: {
        copy: "Strengthen digital operations through prevention, monitoring, threat detection and security testing.",
        cta: "Explore Cybersecurity",
      },
      "iot-digital-services": {
        copy: "Create new value through connected-device, VAS, eSIM, fintech and digital-content services.",
        cta: "Explore Digital Services",
      },
      "network-enterprise-connectivity": {
        copy: "Connect markets and operations through international data connectivity, IP services, roaming and enterprise networking.",
        cta: "Explore Connectivity",
      },
      "interactions-voice-messaging": {
        copy: "Engage customers and monetize traffic through CPaaS, APIs, enterprise communications, international voice and messaging.",
        cta: "Explore Interactions",
      },
    } satisfies Record<PillarSlug, { copy: string; cta: string }>,
  },
  outcomes: {
    title: "Built around how your business grows.",
    items: [
      {
        title: "Grow international revenue",
        copy: "Open new commercial opportunities through connectivity, messaging, digital services and operator-focused solutions.",
      },
      {
        title: "Scale across markets",
        copy: "Extend operations through one international relationship designed to simplify delivery across geographies.",
      },
      {
        title: "Protect critical operations",
        copy: "Strengthen resilience through secure connectivity, monitoring and cybersecurity services.",
      },
      {
        title: "Launch faster",
        copy: "Move from concept to market through integrated technical, commercial and operational support.",
      },
      {
        title: "Create more customer value",
        copy: "Build relevant digital experiences, services and engagement journeys for subscribers and enterprise customers.",
      },
    ],
  },
  solutions: {
    title: "Designed for the decisions you need to make.",
    items: {
      "mobile-operators": {
        copy: "Grow international revenue, protect messaging traffic and launch services that create more value for subscribers.",
        cta: "Solutions for Operators",
      },
      enterprises: {
        copy: "Connect operations, modernize infrastructure and engage customers through integrated digital services.",
        cta: "Solutions for Enterprises",
      },
      "governments-institutions": {
        copy: "Build secure, scalable digital operations and connected public or institutional services.",
        cta: "Solutions for Institutions",
      },
      "wholesale-aggregators": {
        copy: "Access international connectivity, messaging and managed support through one accountable relationship.",
        cta: "Wholesale Solutions",
      },
    } satisfies Record<SolutionSlug, { copy: string; cta: string }>,
  },
  delivery: {
    title: "From complexity to execution.",
    steps: [
      {
        key: "connect",
        title: "Connect",
        copy: "Bring the right networks, platforms and service components together.",
      },
      {
        key: "orchestrate",
        title: "Orchestrate",
        copy: "Align technical and commercial requirements through one managed relationship.",
      },
      {
        key: "deliver",
        title: "Deliver",
        copy: "Launch the agreed solution with clear ownership and implementation control.",
      },
      {
        key: "monitor",
        title: "Monitor",
        copy: "Maintain operational visibility and service continuity.",
      },
      {
        key: "optimize",
        title: "Optimize",
        copy: "Improve performance, efficiency and commercial value over time.",
      },
    ],
  },
  proof: {
    headline:
      "Built on operator experience. Designed for international growth.",
    body: "Telecel Global combines the perspective of a telecom operator with the agility of a specialist B2B technology business. We help operators, enterprises and institutions solve complex connectivity and digital-service challenges through practical, scalable solutions.",
    labels: [
      "Operator and enterprise support",
      "International connectivity",
      "CPaaS and API-enabled services",
      "Cloud and infrastructure solutions",
      "Technical and commercial support",
    ],
  },
  why: {
    title: "Why Telecel Global",
    items: [
      {
        title: "Operator-led understanding",
        copy: "We understand the technical and commercial pressures behind operator and enterprise decisions.",
      },
      {
        title: "One accountable relationship",
        copy: "We bring multiple capabilities into one managed engagement with clear ownership.",
      },
      {
        title: "International reach, African roots",
        copy: "Our African legacy gives us proximity to high-growth markets while our B2B scope connects customers internationally.",
      },
      {
        title: "Solution-led agility",
        copy: "We shape the response around the customer challenge rather than forcing a standard package.",
      },
      {
        title: "Customer proximity",
        copy: "We stay close to the business need, respond quickly and focus on practical delivery.",
      },
    ],
  },
  final: {
    headline: "Ready to connect the next opportunity?",
    body: "Tell us where you need to grow, modernize or launch. We will route your request to the right Telecel Global specialist.",
    primaryCta: "Talk to Sales",
    secondaryCta: "Request a Demo",
    confirmation:
      "Thank you. Your request has been received and will be directed to the appropriate Telecel Global team.",
  },
  seo: {
    metaTitle: "Telecel Global | International Connectivity & Digital Services",
    metaDescription:
      "One managed platform for cloud, data centres, cybersecurity, IoT, enterprise connectivity, voice and messaging. Built for operators and enterprises.",
  },
} as const;

/** Short pillar names taken from the approved "Explore …" CTAs. */
export const PILLAR_SHORT = Object.fromEntries(
  PILLAR_ORDER.map((slug) => [
    slug,
    HOME.pillars.items[slug].cta.replace(/^Explore /, ""),
  ]),
) as Record<PillarSlug, string>;

/** Short audience names taken from the approved "Solutions for …" CTAs. */
export const AUDIENCE_SHORT: Record<SolutionSlug, string> = {
  "mobile-operators": "Operators",
  enterprises: "Enterprises",
  "governments-institutions": "Institutions",
  "wholesale-aggregators": "Wholesale",
};

// ——— 2. Platform ———

export const PLATFORM = {
  title: "One Global B2B Platform",
  headline: "One managed platform. More ways to grow.",
  body: "Bring international connectivity, digital infrastructure, customer engagement and value-added services together through one managed relationship. Telecel Global helps mobile operators and enterprises simplify complexity, accelerate delivery and build new commercial opportunities across markets.",
  layers: {
    "cloud-data-centre": {
      title: "Cloud & Data Centre",
      value:
        "Modernize infrastructure and access managed computing, professional services and data centre capabilities.",
    },
    cybersecurity: {
      title: "Cybersecurity",
      value:
        "Protect connected operations through prevention, monitoring, threat detection and testing.",
    },
    "iot-digital-services": {
      title: "IoT & Digital Services",
      value:
        "Create connected experiences, digital services and new revenue opportunities.",
    },
    "network-enterprise-connectivity": {
      title: "Network & Enterprise Connectivity",
      value:
        "Connect locations, platforms and markets through international data and enterprise networking.",
    },
    "interactions-voice-messaging": {
      title: "Interactions, Voice & Messaging",
      value:
        "Engage customers, route traffic and manage international communications at scale.",
    },
  } satisfies Record<PillarSlug, { title: string; value: string }>,
  /** Section headlines / campaign territories, not competing hero lines. */
  lines: {
    primary:
      "One managed platform for international connectivity and digital services.",
    commercial: "Built to turn international connectivity into growth.",
    operator: "More ways to grow revenue. One managed relationship.",
    subscriber: "Create more value for every market, subscriber and customer.",
  },
  howWeWork: "How We Work: Connect, Orchestrate, Deliver, Monitor, Optimize",
} as const;

// ——— 3. Services ———

export type PackService = { name: string; copy: string; hold?: string };

export type PackPillar = {
  headline: string;
  intro: string;
  services: readonly PackService[];
  cta: { headline: string; body: string };
  seo: { metaTitle: string; metaDescription: string };
};

export const PILLARS: Record<PillarSlug, PackPillar> = {
  "cloud-data-centre": {
    headline: "Modernize infrastructure without adding complexity.",
    intro:
      "Build a more flexible technology foundation through managed cloud, professional services, public and private cloud, colocation and data centre capabilities. Telecel Global helps you align infrastructure decisions with operational performance, scalability and business continuity.",
    services: [
      {
        name: "Cloud Managed Services",
        copy: "Operate cloud environments with structured management, monitoring and ongoing technical support aligned to your business requirements.",
      },
      {
        name: "Cloud Professional Services",
        copy: "Plan, design and implement cloud initiatives with specialist support across assessment, architecture, migration and optimization.",
      },
      {
        name: "Public & Private Cloud",
        copy: "Select the cloud model that fits your workload, control and scalability requirements, from flexible public environments to dedicated private infrastructure.",
      },
      {
        name: "Colocation",
        copy: "Place critical infrastructure in a managed data centre environment designed to support availability, security and operational continuity.",
      },
      {
        name: "Data Centre Services",
        copy: "Access infrastructure and support services that help keep digital operations connected, managed and ready to scale.",
      },
    ],
    cta: {
      headline: "Build the right infrastructure for your next stage of growth.",
      body: "Talk to our team about your cloud, colocation or data centre requirements.",
    },
    seo: {
      metaTitle: "Cloud & Data Centre Services | Telecel Global",
      metaDescription:
        "Managed cloud, professional services, public and private cloud, colocation and data centre services for operators and enterprises.",
    },
  },
  cybersecurity: {
    headline: "Protect connected operations with practical, layered security.",
    intro:
      "As digital operations expand, security must move with them. Telecel Global brings cybersecurity into the wider connectivity and infrastructure conversation, helping you strengthen protection, improve visibility and identify risk before it disrupts the business.",
    services: [
      {
        name: "Prevention & Protection",
        copy: "Strengthen the security posture of connected systems through controls designed to reduce exposure and protect critical operations.",
      },
      {
        name: "Monitoring & Threat Detection",
        copy: "Improve visibility across digital environments and identify suspicious activity before it develops into operational disruption.",
      },
      {
        name: "Penetration Testing",
        copy: "Assess systems and applications through controlled security testing that identifies vulnerabilities and supports targeted remediation.",
      },
      {
        name: "Secure Connectivity",
        copy: "Combine connectivity and security requirements to support more resilient access across locations, users and digital services.",
      },
    ],
    cta: {
      headline: "Make security part of the infrastructure decision.",
      body: "Speak with Telecel Global about the protection, visibility and testing requirements behind your connected operations.",
    },
    seo: {
      metaTitle: "Cybersecurity Services | Telecel Global",
      metaDescription:
        "Cybersecurity services for connected operations, including prevention, threat monitoring, penetration testing and secure connectivity.",
    },
  },
  "iot-digital-services": {
    headline: "Turn connectivity into new digital value.",
    intro:
      "Create services that go beyond connection. Telecel Global brings together IoT, telecommunications VAS, digital content, fintech and travel eSIM capabilities to help operators and enterprises launch new experiences, improve operations and build additional revenue opportunities.",
    services: [
      {
        name: "IoT Connectivity & Device Management",
        copy: "Connect, monitor, configure and manage devices across networks through a centralized operational approach designed for scalable IoT deployments.",
      },
      {
        name: "Asset Tracking & Fleet Management",
        copy: "Improve visibility, control and operating efficiency through connected asset and vehicle tracking.",
      },
      {
        name: "Remote & Industrial Monitoring",
        copy: "Monitor equipment, infrastructure and operating conditions through connected sensors, remote visibility and data-led maintenance.",
        hold: "Industrial IoT pending product-owner confirmation.",
      },
      {
        name: "Smart City Solutions",
        copy: "Enable connected urban services across transport, utilities, infrastructure and public operations.",
        hold: "Smart City pending product-owner confirmation.",
      },
      {
        name: "Telecommunications VAS",
        copy: "Increase subscriber engagement and revenue through caller identification, call management, lending, loyalty, data sharing and call-completion solutions.",
      },
      {
        name: "Digital Services",
        copy: "Launch entertainment, gaming, content, subscription and monetization services designed to deepen engagement and create new revenue.",
      },
      {
        name: "Fintech Solutions",
        copy: "Enable digital payments, wallets, direct carrier billing, merchant services, top-up, gateway integration and digital lending experiences.",
        hold: "Fintech pending product-owner confirmation.",
      },
      {
        name: "Global Data Wholesale",
        copy: "Launch and scale wholesale mobile data through real-time eSIM provisioning, IMSI management and API-driven connectivity on a cloud-native, multi-tenant platform.",
      },
      {
        name: "Travel eSIM",
        copy: "Offer instant digital connectivity through flexible data plans and a centralized eSIM management experience.",
        hold: "Travel eSIM pending product-owner confirmation.",
      },
    ],
    cta: {
      headline: "Build the next service your customers will value.",
      body: "Talk to Telecel Global about the IoT, VAS, fintech, content or eSIM opportunity you are ready to develop.",
    },
    seo: {
      metaTitle: "IoT & Digital Services | Telecel Global",
      metaDescription:
        "IoT, telecom VAS, fintech, digital content and travel eSIM solutions designed to improve operations and create new customer value.",
    },
  },
  "network-enterprise-connectivity": {
    headline: "Connect markets, operations and opportunities.",
    intro:
      "Build the international connectivity foundation behind your business. Telecel Global helps operators and enterprises connect locations, platforms and markets through data, IP and managed networking services designed around performance, reach and operational control.",
    services: [
      {
        name: "IPLC & Ethernet Services",
        copy: "Connect international locations through dedicated point-to-point capacity and Ethernet services aligned to enterprise and carrier requirements.",
      },
      {
        name: "IP Transit",
        copy: "Access global internet connectivity through scalable IP transit designed to support international traffic and network growth.",
      },
      {
        name: "Network-as-a-Service",
        copy: "Consume networking capabilities through a more flexible managed model that supports changing capacity and operational requirements.",
      },
      {
        name: "SD-WAN & SD-LAN",
        copy: "Improve control, visibility and performance across distributed enterprise networks through software-defined connectivity.",
      },
      {
        name: "Satellite Services",
        copy: "Extend connectivity to locations where terrestrial access is limited or where additional resilience is required.",
      },
      {
        name: "IP-VPN",
        copy: "Connect offices, users and operations through private IP networks designed for secure enterprise communication.",
      },
      {
        name: "Roaming & Interconnect",
        copy: "Support international operator connectivity through structured roaming and interconnect services.",
      },
    ],
    cta: {
      headline: "Connect the markets that matter to your business.",
      body: "Share your locations, capacity and performance requirements with our connectivity team.",
    },
    seo: {
      metaTitle: "Network & Enterprise Connectivity | Telecel Global",
      metaDescription:
        "International data connectivity, IP transit, SD-WAN, satellite, IP-VPN, roaming and enterprise networking services.",
    },
  },
  "interactions-voice-messaging": {
    headline:
      "Turn every interaction into stronger customer and commercial value.",
    intro:
      "Bring enterprise engagement, APIs, messaging protection and international traffic services together through one coordinated portfolio. Telecel Global helps operators and enterprises communicate at scale, protect messaging ecosystems and build more relevant customer journeys.",
    services: [
      {
        name: "CPaaS & APIs",
        copy: "Integrate messaging, voice and communication capabilities into business applications through scalable APIs.",
      },
      {
        name: "Omnichannel Communication",
        copy: "Create connected customer journeys across SMS, WhatsApp, mobile applications, web portals, USSD and other digital channels.",
      },
      {
        name: "Campaign Management",
        copy: "Plan, automate and manage targeted communication campaigns across customer segments and channels.",
      },
      {
        name: "Customer Value Management",
        copy: "Use customer insight and segmentation to create more relevant engagement and improve lifetime value.",
      },
      {
        name: "Data Analytics",
        copy: "Turn operational and customer data into practical insight that supports better decisions.",
      },
      {
        name: "Geo-Location Messaging",
        copy: "Deliver relevant location-based notifications and engagement based on approved positioning capabilities.",
      },
      {
        name: "Referral & Loyalty",
        copy: "Support acquisition and retention through referral journeys, rewards and loyalty programs.",
      },
      {
        name: "Self-Care Platforms",
        copy: "Give customers direct access to account management, subscriptions and support through digital channels.",
      },
      {
        name: "AI-Powered eKYC",
        copy: "Accelerate digital onboarding through identity verification, document validation and fraud-control workflows.",
      },
      {
        name: "Custom Software Development",
        copy: "Design and build tailored platforms, integrations and digital solutions around specific business requirements.",
      },
      {
        name: "Enterprise Messaging",
        copy: "Support alerts, notifications, authentication, service communication and customer engagement across enterprise use cases.",
      },
      {
        name: "A2P Messaging",
        copy: "Deliver high-volume application-to-person traffic through secure, high-performance connectivity across operator networks and leading digital ecosystems.",
      },
      {
        name: "P2P Messaging",
        copy: "Enable reliable international person-to-person messaging across operator networks.",
      },
      {
        name: "P2A Messaging",
        copy: "Route subscriber-originated traffic into applications and digital services through Telecel's own and selected customer networks.",
      },
      {
        name: "SMS Firewall",
        copy: "Protect messaging ecosystems from fraud, grey routes, spoofing, phishing, spam and unauthorized traffic while supporting revenue protection.",
      },
      {
        name: "Managed SMS Firewall",
        copy: "Extend firewall capability through managed monitoring, policy optimization, traffic analysis, maintenance and performance support.",
      },
      {
        name: "International Voice",
        copy: "Connect international voice traffic through wholesale services supported by technical and commercial expertise.",
      },
    ],
    cta: {
      headline: "Create better interactions and stronger traffic value.",
      body: "Talk to Telecel Global about CPaaS, enterprise engagement, messaging protection, international messaging or voice requirements.",
    },
    seo: {
      metaTitle: "Interactions, Voice & Messaging | Telecel Global",
      metaDescription:
        "CPaaS, omnichannel engagement, enterprise messaging, A2P, P2P, P2A, SMS Firewall, managed services and international voice.",
    },
  },
};

/**
 * Approved sitemap sub-services per pillar (pack p.3–4, brief §02), in
 * sitemap order. Each lists the detailed approved services it covers; the
 * pillar page renders the detail under these titles as anchored modules.
 */
export const SITEMAP_SERVICES: Record<
  PillarSlug,
  readonly { name: string; services: readonly string[] }[]
> = {
  "cloud-data-centre": [
    { name: "Cloud Managed Services", services: ["Cloud Managed Services"] },
    {
      name: "Cloud Professional Services",
      services: ["Cloud Professional Services"],
    },
    { name: "Public & Private Cloud", services: ["Public & Private Cloud"] },
    {
      name: "Colocation & Data Centre Services",
      services: ["Colocation", "Data Centre Services"],
    },
  ],
  cybersecurity: [
    { name: "Prevention & Protection", services: ["Prevention & Protection"] },
    {
      name: "Monitoring & Threat Detection",
      services: ["Monitoring & Threat Detection"],
    },
    { name: "Penetration Testing", services: ["Penetration Testing"] },
    { name: "Secure Connectivity", services: ["Secure Connectivity"] },
  ],
  "iot-digital-services": [
    {
      name: "IoT Solutions",
      services: [
        "IoT Connectivity & Device Management",
        "Asset Tracking & Fleet Management",
        "Remote & Industrial Monitoring",
        "Smart City Solutions",
      ],
    },
    { name: "Telecommunications VAS", services: ["Telecommunications VAS"] },
    { name: "Digital Services", services: ["Digital Services"] },
    { name: "Fintech Solutions", services: ["Fintech Solutions"] },
    { name: "Global Data Wholesale", services: ["Global Data Wholesale"] },
    { name: "Travel eSIM", services: ["Travel eSIM"] },
  ],
  "network-enterprise-connectivity": [
    {
      name: "IPLC & Ethernet Services",
      services: ["IPLC & Ethernet Services"],
    },
    { name: "IP Transit", services: ["IP Transit"] },
    { name: "Network-as-a-Service", services: ["Network-as-a-Service"] },
    { name: "SD-WAN & SD-LAN", services: ["SD-WAN & SD-LAN"] },
    { name: "Satellite Services", services: ["Satellite Services"] },
    { name: "IP-VPN", services: ["IP-VPN"] },
    { name: "Roaming & Interconnect", services: ["Roaming & Interconnect"] },
  ],
  "interactions-voice-messaging": [
    { name: "CPaaS & APIs", services: ["CPaaS & APIs"] },
    {
      name: "Omnichannel & Enterprise Engagement",
      services: [
        "Omnichannel Communication",
        "Campaign Management",
        "Customer Value Management",
        "Data Analytics",
        "Geo-Location Messaging",
        "Referral & Loyalty",
        "Self-Care Platforms",
        "AI-Powered eKYC",
        "Custom Software Development",
      ],
    },
    {
      name: "A2P, P2P & P2A Messaging",
      services: ["A2P Messaging", "P2P Messaging", "P2A Messaging"],
    },
    {
      name: "SMS Firewall & Managed Services",
      services: ["SMS Firewall", "Managed SMS Firewall"],
    },
    { name: "Enterprise Messaging", services: ["Enterprise Messaging"] },
    { name: "International Voice", services: ["International Voice"] },
  ],
};

/**
 * Where each approved route / relevant-service label leads: its pillar and
 * the sitemap sub-service anchor on that pillar page (links only; labels
 * stay verbatim).
 */
export const ROUTE_TARGETS: Record<
  string,
  { pillar: PillarSlug; anchor?: string }
> = {
  "International connectivity": { pillar: "network-enterprise-connectivity" },
  Connectivity: { pillar: "network-enterprise-connectivity" },
  Network: { pillar: "network-enterprise-connectivity" },
  IPLC: {
    pillar: "network-enterprise-connectivity",
    anchor: "iplc-and-ethernet-services",
  },
  "IP Transit": {
    pillar: "network-enterprise-connectivity",
    anchor: "ip-transit",
  },
  "IP-VPN": { pillar: "network-enterprise-connectivity", anchor: "ip-vpn" },
  "SD-WAN": {
    pillar: "network-enterprise-connectivity",
    anchor: "sd-wan-and-sd-lan",
  },
  Satellite: {
    pillar: "network-enterprise-connectivity",
    anchor: "satellite-services",
  },
  Roaming: {
    pillar: "network-enterprise-connectivity",
    anchor: "roaming-and-interconnect",
  },
  Cloud: { pillar: "cloud-data-centre" },
  Colocation: {
    pillar: "cloud-data-centre",
    anchor: "colocation-and-data-centre-services",
  },
  Cybersecurity: { pillar: "cybersecurity" },
  IoT: { pillar: "iot-digital-services", anchor: "iot-solutions" },
  VAS: { pillar: "iot-digital-services", anchor: "telecommunications-vas" },
  Fintech: { pillar: "iot-digital-services", anchor: "fintech-solutions" },
  "Digital Services": {
    pillar: "iot-digital-services",
    anchor: "digital-services",
  },
  "Travel eSIM": { pillar: "iot-digital-services", anchor: "travel-esim" },
  CPaaS: { pillar: "interactions-voice-messaging", anchor: "cpaas-and-apis" },
  Omnichannel: {
    pillar: "interactions-voice-messaging",
    anchor: "omnichannel-and-enterprise-engagement",
  },
  eKYC: {
    pillar: "interactions-voice-messaging",
    anchor: "omnichannel-and-enterprise-engagement",
  },
  "Custom Software": {
    pillar: "interactions-voice-messaging",
    anchor: "omnichannel-and-enterprise-engagement",
  },
  CVM: {
    pillar: "interactions-voice-messaging",
    anchor: "omnichannel-and-enterprise-engagement",
  },
  Analytics: {
    pillar: "interactions-voice-messaging",
    anchor: "omnichannel-and-enterprise-engagement",
  },
  Loyalty: {
    pillar: "interactions-voice-messaging",
    anchor: "omnichannel-and-enterprise-engagement",
  },
  Messaging: {
    pillar: "interactions-voice-messaging",
    anchor: "a2p-p2p-and-p2a-messaging",
  },
  "A2P/P2A": {
    pillar: "interactions-voice-messaging",
    anchor: "a2p-p2p-and-p2a-messaging",
  },
  "A2P/P2P/P2A": {
    pillar: "interactions-voice-messaging",
    anchor: "a2p-p2p-and-p2a-messaging",
  },
  "SMS Firewall": {
    pillar: "interactions-voice-messaging",
    anchor: "sms-firewall-and-managed-services",
  },
  "Managed Firewall": {
    pillar: "interactions-voice-messaging",
    anchor: "sms-firewall-and-managed-services",
  },
  Voice: {
    pillar: "interactions-voice-messaging",
    anchor: "international-voice",
  },
};

// ——— 4. Solutions ———

export type PackSolution = {
  headline: string;
  intro: string;
  /** Approved "priority routes" labels, in order. */
  routes: readonly string[];
};

export const SOLUTIONS: Record<SolutionSlug, PackSolution> = {
  "mobile-operators": {
    headline: "Grow international revenue. Create more subscriber value.",
    intro:
      "Connect international traffic, protect messaging ecosystems and launch digital services through a portfolio shaped around operator economics and customer growth.",
    routes: [
      "International connectivity",
      "A2P/P2A",
      "SMS Firewall",
      "CPaaS",
      "VAS",
      "IoT",
      "Fintech",
    ],
  },
  enterprises: {
    headline: "Connect operations. Modernize infrastructure. Engage customers.",
    intro:
      "Bring cloud, data centres, security, enterprise connectivity and customer engagement into one managed relationship built around your business priorities.",
    routes: [
      "Cloud",
      "Cybersecurity",
      "Network",
      "CPaaS",
      "Omnichannel",
      "eKYC",
    ],
  },
  "governments-institutions": {
    headline: "Build secure digital services that can scale.",
    intro:
      "Support connected institutions and public-service delivery through secure infrastructure, international connectivity and digital platforms designed around operational needs.",
    routes: [
      "Connectivity",
      "Cloud",
      "Cybersecurity",
      "IoT",
      "eKYC",
      "Custom Software",
    ],
  },
  "wholesale-aggregators": {
    headline:
      "Access international capability through one accountable relationship.",
    intro:
      "Connect traffic, services and commercial requirements through a flexible B2B portfolio covering connectivity, messaging, voice and managed support.",
    routes: ["IP Transit", "Roaming", "A2P/P2P/P2A", "SMS Firewall", "Voice"],
  },
};

export const SOLUTIONS_CTA =
  "Tell us the outcome you need. We will connect you with the right Telecel Global team and service path.";

// ——— 5. Use cases ———

export type PackUseCase = {
  headline: string;
  summary: string;
  /** Approved "relevant services" labels, in order. */
  services: readonly string[];
};

/** Use Cases hub hero (map hero above the six use-case sections). */
export const USE_CASES_HERO = {
  title: "Connect markets, protect traffic and launch what comes next.",
  body: "Six business outcomes we deliver for mobile operators, enterprises, governments and wholesale providers, combining connectivity, cloud, security, IoT and communications under one international team.",
  primaryCta: "Contact us",
  secondaryCta: "Explore the use cases",
} as const;

export const USE_CASES: Record<UseCaseSlug, PackUseCase> = {
  "grow-international-revenue": {
    headline:
      "Turn connectivity and digital services into new commercial opportunity.",
    summary:
      "Support operator growth through international traffic, subscriber services, enterprise engagement and digital monetization.",
    services: ["Messaging", "Voice", "VAS", "Fintech", "Digital Services"],
  },
  "modernize-customer-engagement": {
    headline: "Create more relevant interactions across every channel.",
    summary:
      "Use APIs, omnichannel platforms, analytics and customer-value tools to improve communication and engagement.",
    services: ["CPaaS", "Omnichannel", "CVM", "Analytics", "Loyalty"],
  },
  "secure-messaging-traffic": {
    headline: "Protect traffic. Recover value. Improve control.",
    summary:
      "Strengthen messaging ecosystems through firewall technology, managed operations and traffic insight.",
    services: ["SMS Firewall", "Managed Firewall", "A2P/P2A"],
  },
  "scale-across-markets": {
    headline: "Connect new locations without multiplying complexity.",
    summary:
      "Bring international data, IP, cloud and managed networking requirements into one coordinated engagement.",
    services: ["IPLC", "IP Transit", "IP-VPN", "SD-WAN", "Cloud"],
  },
  "build-resilient-infrastructure": {
    headline: "Make infrastructure ready for growth and disruption.",
    summary:
      "Combine cloud, data centres, secure connectivity and cybersecurity to strengthen operational continuity.",
    services: ["Cloud", "Colocation", "Cybersecurity", "Satellite"],
  },
  "launch-new-digital-services": {
    headline:
      "Move from idea to market with the right platform and operating support.",
    summary:
      "Build and launch connected, customer-facing services across IoT, VAS, fintech, content and eSIM.",
    services: ["IoT", "VAS", "Fintech", "Digital Services", "Travel eSIM"],
  },
};

// ——— 6. Why Telecel Global ———

export const WHY = {
  hero: "International capability, delivered with operator understanding.",
  intro:
    "Telecel Global is the international B2B arm of Telecel. We help mobile operators, enterprises, governments and wholesale providers connect markets, modernize operations and create new digital opportunities through an integrated technology portfolio.",
  items: [
    {
      title: "Operator perspective",
      copy: "Our understanding begins with the realities of telecom operations, traffic, customer value and market growth.",
    },
    {
      title: "Solution orientation",
      copy: "We shape the response around the business challenge, combining the capabilities required to move from need to execution.",
    },
    {
      title: "Agility and proximity",
      copy: "We stay close to customers, respond quickly and keep the engagement focused on practical outcomes.",
    },
    {
      title: "African roots, international ambition",
      copy: "Our African legacy gives us proximity to high-growth markets, while our international B2B role connects customers across wider ecosystems.",
    },
  ],
  /** Brand idea "Connecting Energies": used once, as this closing line. */
  closing:
    "Connecting the capabilities, markets and people that move your business forward.",
  about:
    "Telecel Global is Telecel's international B2B business, serving mobile operators, enterprises, governments, institutions and wholesale providers. Our portfolio spans international connectivity, cloud and data centre services, cybersecurity, IoT and digital services, enterprise interactions, voice and messaging. We combine telecom operating perspective, customer proximity and solution-led agility to help clients scale, modernize and create new value across markets.",
  leadership: {
    headline: "Leadership connected to customers, markets and delivery.",
    intro:
      "Meet the leaders shaping Telecel Global's international growth, product direction and customer delivery across markets.",
  },
  partners: {
    headline: "An ecosystem built to extend customer capability.",
    intro:
      "Telecel Global works across technology, operator and enterprise ecosystems to support international connectivity and digital-service delivery.",
    hold: "Company names, logos and partnership descriptions only after legal and commercial clearance.",
  },
} as const;

// ——— 8. Contact ———

export const CONTACT = {
  hero: "Start with the outcome you need.",
  intro:
    "Tell us where you need to connect, grow, modernize or launch. We will route your request to the right Telecel Global team.",
  cta: "Talk to Sales",
  secondaryCta: "Request a Demo",
  routing: [
    "Cloud & Data Centre",
    "Cybersecurity",
    "IoT & Digital Services",
    "Network & Enterprise Connectivity",
    "Interactions, Voice & Messaging",
    "Partnership / Other",
  ],
  confirm: {
    title: "Send your request?",
    body: "Please check your details. We will use them to route your request to the right team.",
    edit: "Edit details",
    send: "Confirm and send",
  },
  thanks: {
    eyebrow: "Request received",
    title: "Thank you for reaching out.",
    body: "Your request is with Telecel Global. A member of our team will review it and get back to you shortly.",
    steps: [
      "We route your request to the right specialist team.",
      "A specialist reviews your business need.",
      "We get back to you by your preferred contact method.",
    ],
    home: "Back to home",
    again: "Send another request",
  },
} as const;
