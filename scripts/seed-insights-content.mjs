/**
 * Sample Insights articles for scripts/seed-insights.mjs.
 *
 * Bodies use only the tags the CMS editor and sanitiser allow (p, h2, h3,
 * strong, em, a, ul, ol, li, blockquote, hr), so seeded articles stay
 * editable in the dashboard. Placeholder copy: replace before launch.
 */

/** Category labels must match constants/blog-categories.ts. */
export const CAT = {
  news: "Company News",
  cloud: "Cloud & Data Centre",
  cyber: "Cybersecurity",
  iot: "IoT & Digital Services",
  net: "Network & Connectivity",
  voice: "Voice & Messaging",
};

const p = (text) => `<p>${text}</p>`;
const h2 = (text) => `<h2>${text}</h2>`;
const h3 = (text) => `<h3>${text}</h3>`;
const a = (href, text) => `<a href="${href}">${text}</a>`;
const ul = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
/** Numbered steps; each item is [bold lead-in, rest of the sentence]. */
const steps = (items) =>
  `<ol>${items.map(([lead, rest]) => `<li><strong>${lead}</strong> ${rest}</li>`).join("")}</ol>`;
const quote = (text, cite) =>
  `<blockquote><p>${text}</p>${cite ? `<p><em>${cite}</em></p>` : ""}</blockquote>`;
/** Divider, "Key takeaways" heading and list: styled as a callout. */
const takeaways = (items) => `<hr>${h2("Key takeaways")}${ul(items)}`;
const service = (slug) => `/services/${slug}`;
const SALES = "/contact?intent=sales";

export const ARTICLES = [
  {
    slug: "managed-connectivity-multi-market-operations",
    title: "How managed connectivity simplifies multi-market operations",
    summary:
      "What enterprises gain when IP transit, SD-WAN and roaming are run by one accountable partner.",
    categories: [CAT.net, CAT.cyber],
    photo: "1782055984204-43c6cdfb99b1",
    featured: true,
    daysAgo: 2,
    body: [
      p(
        "Operating across several markets usually means several carriers, several contracts and several support desks. Each one works on its own terms, and the gaps between them are where outages, delays and surprise costs appear. Managed connectivity replaces that patchwork with one network, one point of contact and one view of performance.",
      ),
      p(
        "This article looks at what changes when connectivity is run as a single managed service, where the benefits show up first, and how to plan the move without disrupting what already works.",
      ),
      h2("The hidden cost of a patchwork network"),
      p(
        "Most multi-market networks were not designed; they accumulated. A new office brought a local carrier, a new partner brought a new link, and a new application brought a new security exception. Over time the network works, but nobody can see it end to end.",
      ),
      ul([
        "<strong>Fragmented support:</strong> every incident starts with working out whose problem it is.",
        "<strong>Inconsistent policies:</strong> security and routing rules differ from site to site.",
        "<strong>Slow expansion:</strong> each new market is a fresh procurement exercise.",
        "<strong>Limited visibility:</strong> performance data lives in separate portals, if it exists at all.",
      ]),
      h2("One network, many markets"),
      p(
        "IPLC, Ethernet and IP transit can be planned as a single backbone rather than market by market, so new sites connect to the same policies and service levels from day one. The underlying links may still come from different sources, but they are engineered, monitored and supported as one network.",
      ),
      h3("Backbone first, sites second"),
      p(
        "Designing the backbone before adding sites means capacity, redundancy and routing are decided once. New locations then plug into a known structure instead of reshaping it every time.",
      ),
      h3("Policies that travel with traffic"),
      p(
        "When SD-WAN and SD-LAN are managed alongside the links underneath them, application priorities and security rules follow traffic wherever it goes, between branches, data centres and cloud platforms.",
      ),
      quote(
        "The goal is simple: a new market should feel like adding a site, not starting a new project.",
        "Telecel Global connectivity team",
      ),
      h2("Planning the move"),
      p(
        "A move to managed connectivity works best in stages. Trying to replace everything at once concentrates risk; staging it lets each step prove itself.",
      ),
      steps([
        [
          "Map today's traffic.",
          "Document where data actually flows between sites, clouds and partners, not where the diagrams say it flows.",
        ],
        [
          "Agree service levels.",
          "Decide what availability, latency and response times each type of site really needs.",
        ],
        [
          "Pilot with representative sites.",
          "Choose a mix of large and small locations so the design is tested under real conditions.",
        ],
        [
          "Migrate in waves.",
          "Move remaining sites in groups, keeping the old links in place until each wave is stable.",
        ],
      ]),
      h2("What to look for in a partner"),
      ul([
        "Reach in the markets you operate in today and plan to enter next",
        "SD-WAN and SD-LAN managed alongside the underlying links",
        "Secure connectivity built in, not added later",
        "One support desk that owns incidents from start to finish",
      ]),
      takeaways([
        "A patchwork network hides its true cost in support time and slow expansion.",
        "Designing one backbone first makes every new site faster to connect.",
        "Stage the migration: map, agree, pilot, then move in waves.",
      ]),
      p(
        `Explore ${a(service("network-enterprise-connectivity"), "Network &amp; Enterprise Connectivity")}, or ${a(SALES, "talk to our sales team")} about the markets you operate in.`,
      ),
    ],
  },
  {
    slug: "telecel-global-international-b2b-portfolio",
    title:
      "Telecel Global brings its B2B portfolio under one managed relationship",
    summary:
      "Connectivity, cloud, security, IoT and communications services now sit behind one international team.",
    categories: [CAT.news],
    photo: "1513061379709-ef0cd1695189",
    daysAgo: 6,
    body: [
      p(
        "Telecel Global is the international B2B arm of Telecel, serving mobile operators, enterprises, governments and wholesale providers. Its portfolio now sits behind one managed relationship, so customers can plan connectivity, cloud, security and communications together rather than service by service.",
      ),
      h2("Why one relationship matters"),
      p(
        "Customers rarely buy one service in isolation. A new market launch can involve connectivity, hosting, security monitoring and customer messaging at the same time. Handling each through a separate team adds handovers, and every handover adds delay.",
      ),
      quote(
        "Customers asked for fewer handovers. One relationship across services is how we answer that.",
        "Telecel Global leadership team",
      ),
      h2("Five service areas, one point of contact"),
      ul([
        `${a(service("cloud-data-centre"), "Cloud &amp; Data Centre Services")}: managed and professional cloud services, public and private cloud, colocation`,
        `${a(service("cybersecurity"), "Cybersecurity")}: prevention, monitoring, threat detection and testing`,
        `${a(service("iot-digital-services"), "IoT &amp; Digital Services")}: connected devices, VAS, eSIM and digital content`,
        `${a(service("network-enterprise-connectivity"), "Network &amp; Enterprise Connectivity")}: international data, IP services and enterprise networking`,
        `${a(service("interactions-voice-messaging"), "Interactions, Voice &amp; Messaging")}: CPaaS, APIs, voice and messaging`,
      ]),
      h2("How engagements work"),
      steps([
        [
          "One account team.",
          "A single commercial contact coordinates every service a customer uses.",
        ],
        [
          "Shared delivery plan.",
          "Projects that span services are planned once, with one timeline.",
        ],
        [
          "Joined-up support.",
          "Incidents are owned end to end, whichever service they start in.",
        ],
      ]),
      h3("Who it is for"),
      p(
        "Mobile operators looking to grow international revenue, enterprises scaling across markets, governments and institutions modernising critical services, and wholesale providers extending their reach.",
      ),
      takeaways([
        "Five service areas now sit behind one managed relationship.",
        "Multi-service projects are planned and supported as one.",
        "Each service keeps its specialists; coordination happens above them.",
      ]),
      p(
        `Want to see how the portfolio fits your plans? ${a(SALES, "Talk to Sales")}.`,
      ),
    ],
  },
  {
    slug: "public-private-hybrid-cloud",
    title: "Choosing between public, private and hybrid cloud",
    summary:
      "A practical framework for matching workloads to the right cloud model.",
    categories: [CAT.cloud],
    photo: "1506399558188-acca6f8cbf41",
    daysAgo: 9,
    body: [
      p(
        "Few organisations run everything in one cloud model. The useful question is not which cloud, but which workload belongs where, and how the pieces stay manageable together once they are spread across platforms.",
      ),
      h2("Three models, three trade-offs"),
      h3("Public cloud"),
      p(
        "Fast to start and easy to scale. Best for variable demand, new services and workloads that benefit from managed platform features.",
      ),
      h3("Private cloud"),
      p(
        "Dedicated capacity with more control over location, configuration and isolation. Suited to steady workloads with strict data residency or performance needs.",
      ),
      h3("Hybrid cloud"),
      p(
        "A mix of both, connected so workloads and data can move where they fit best. The hardest part is not the technology but keeping operations consistent.",
      ),
      h2("Start from the workload"),
      p("For each workload, answer four questions before choosing a model:"),
      steps([
        [
          "Where must the data live?",
          "Regulation and customer contracts often settle the question on their own.",
        ],
        [
          "How sensitive is it to latency?",
          "Systems that talk constantly to users or each other belong close together.",
        ],
        [
          "How predictable is demand?",
          "Steady load favours dedicated capacity; spiky load favours elastic platforms.",
        ],
        [
          "Who will run it?",
          "A model the team cannot operate well is the wrong model, however attractive on paper.",
        ],
      ]),
      quote(
        "Hybrid is rarely a compromise. Most of the time it is simply an honest map of what each workload needs.",
        "Telecel Global cloud team",
      ),
      h2("Keep operations in one place"),
      p(
        "Managed cloud services and professional services help keep monitoring, backups, patching and change control consistent across models. That is where most of the long-term cost and risk sits, far more than in the initial migration.",
      ),
      ul([
        "One monitoring view across public and private environments",
        "Backup and recovery tested the same way everywhere",
        "Direct connectivity between clouds instead of the public internet",
      ]),
      takeaways([
        "Choose the model per workload, not per organisation.",
        "Residency, latency, demand and operations decide the fit.",
        "Consistent operations matter more than the platform mix.",
      ]),
      p(
        `Learn more about ${a(service("cloud-data-centre"), "Cloud &amp; Data Centre Services")}.`,
      ),
    ],
  },
  {
    slug: "security-baseline-monitoring-to-response",
    title: "From monitoring to response: building a security baseline",
    summary:
      "Where prevention, threat detection and penetration testing fit together.",
    categories: [CAT.cyber],
    photo: "1614064548237-096f735f344f",
    daysAgo: 13,
    body: [
      p(
        "A security baseline is the set of controls every system meets before anything more advanced is layered on top. Without it, monitoring produces noise rather than answers, and testing finds the same problems again and again.",
      ),
      h2("Why a baseline comes first"),
      p(
        "Advanced tools are only as good as the environment they watch. If configurations drift, access is inconsistent and nobody knows what normal looks like, alerts multiply and real threats hide among them.",
      ),
      h2("Three layers that work together"),
      h3("1. Prevention and protection"),
      p(
        "Hardened configurations, patching on a known schedule, and access based on role rather than habit. This layer removes the easy routes in.",
      ),
      h3("2. Monitoring and threat detection"),
      p(
        "Collecting the right signals from networks, endpoints and applications, and knowing which deviations matter. Detection is only useful when someone is ready to act on it.",
      ),
      h3("3. Penetration testing"),
      p(
        "Testing the first two layers from an attacker's point of view, on a regular cycle and after major changes.",
      ),
      quote(
        "Testing without a baseline tells you what is broken. Testing against a baseline tells you what changed.",
        "Telecel Global security team",
      ),
      h2("Building it in practice"),
      steps([
        [
          "Inventory what you run.",
          "You cannot protect systems you do not know about.",
        ],
        [
          "Set the minimum standard.",
          "Agree configuration, patching and access rules for each system type.",
        ],
        [
          "Measure drift.",
          "Monitor for systems that fall below the standard, not just for attacks.",
        ],
        [
          "Test and repeat.",
          "Use penetration tests to check the baseline holds, then raise it.",
        ],
      ]),
      h2("Where the network fits"),
      p(
        "Secure connectivity ties the layers to the network itself, so the same policies follow traffic between sites, clouds and partners instead of stopping at the edge of each location.",
      ),
      takeaways([
        "A baseline turns monitoring from noise into signal.",
        "Prevention, detection and testing each check the others.",
        "Measure drift from the standard, not only attacks.",
      ]),
      p(
        `Explore ${a(service("cybersecurity"), "Cybersecurity")} services, or ${a(SALES, "talk to our team")}.`,
      ),
    ],
  },
  {
    slug: "cpaas-apis-messaging-engagement",
    title: "CPaaS and APIs: turning messaging into engagement",
    summary:
      "How omnichannel communication and campaign tools reach customers where they are.",
    categories: [CAT.voice],
    photo: "1626863905121-3b0c0ed7b94c",
    daysAgo: 17,
    body: [
      p(
        "Customers expect to move between SMS, chat apps and voice without repeating themselves. Communications platform as a service (CPaaS) makes that possible through APIs that sit inside the systems a business already uses.",
      ),
      h2("From messages to journeys"),
      p(
        "A single message is a notification. A sequence of well-timed messages across the right channels is a journey: onboarding, payment reminders, delivery updates, support follow-ups.",
      ),
      ul([
        "<strong>CPaaS &amp; APIs</strong> connect messaging to CRM, billing and support systems.",
        "<strong>Omnichannel communication</strong> reaches customers on SMS, chat apps and voice.",
        "<strong>Campaign management</strong> builds consent and timing into every send.",
        "<strong>Data analytics</strong> shows which journeys actually convert.",
      ]),
      quote(
        "The channel matters less than the moment. The right message at the right time is the whole job.",
        "Telecel Global messaging team",
      ),
      h2("Designing the first journey"),
      steps([
        [
          "Pick one high-value moment.",
          "Onboarding and payment reminders usually show results fastest.",
        ],
        [
          "Map the triggers.",
          "Decide which system events start, pause or end the journey.",
        ],
        [
          "Choose channels by context.",
          "Urgent and short suits SMS; rich and conversational suits chat apps.",
        ],
        [
          "Measure and adjust.",
          "Compare completion rates before and after, then refine timing and wording.",
        ],
      ]),
      h3("Consent and trust"),
      p(
        "Every journey should respect opt-in, frequency and quiet hours. Trust lost to a badly timed message is hard to win back, and it affects every message that follows.",
      ),
      takeaways([
        "Think in journeys, not individual messages.",
        "APIs bring messaging into the systems you already run.",
        "Start with one moment, measure it, then expand.",
      ]),
      p(
        `Explore ${a(service("interactions-voice-messaging"), "Interactions, Voice &amp; Messaging")}.`,
      ),
    ],
  },
  {
    slug: "managing-connected-devices-across-borders",
    title: "Managing connected devices across borders",
    summary:
      "IoT connectivity, eSIM and device management for fleets that cross markets.",
    categories: [CAT.iot],
    photo: "1713857297379-6fc26e70f581",
    daysAgo: 21,
    body: [
      p(
        "Connected devices rarely stay in one country. Trackers, meters, sensors and vehicles move, and connectivity has to follow them without manual SIM swaps, site visits or surprise costs.",
      ),
      h2("What changes at scale"),
      p(
        "A pilot of a few hundred devices can be managed by hand. A fleet of tens of thousands across several markets cannot. The work shifts from connecting devices to operating them.",
      ),
      ul([
        "<strong>IoT connectivity &amp; device management</strong> from one console",
        "<strong>eSIM profiles</strong> that switch networks remotely",
        "<strong>Asset tracking &amp; fleet management</strong> built on the same data",
      ]),
      quote(
        "A thousand devices is a deployment. A hundred thousand across ten markets is an operation.",
        "Telecel Global IoT team",
      ),
      h2("Planning a cross-border fleet"),
      steps([
        [
          "Define where devices will travel.",
          "Coverage and commercial terms depend on the markets in play.",
        ],
        [
          "Choose the connectivity model.",
          "Roaming, local profiles or eSIM each suit different patterns of movement.",
        ],
        [
          "Automate provisioning.",
          "Devices should activate and configure themselves on first connection.",
        ],
        [
          "Monitor usage and health.",
          "Spot silent devices and unusual data use before they become costs.",
        ],
      ]),
      h3("Beyond connectivity"),
      p(
        "Telecommunications value-added services and digital services can turn device data into new offers for customers, from usage-based pricing to proactive maintenance.",
      ),
      takeaways([
        "At scale, IoT is an operations problem as much as a connectivity one.",
        "eSIM and remote provisioning remove most manual work.",
        "Monitoring keeps fleets predictable, technically and commercially.",
      ]),
      p(
        `Explore ${a(service("iot-digital-services"), "IoT &amp; Digital Services")}.`,
      ),
    ],
  },
  {
    slug: "sd-wan-multi-site-enterprises",
    title: "SD-WAN for multi-site enterprises: what to plan first",
    summary:
      "Sequencing links, policies and security when moving branches to SD-WAN.",
    categories: [CAT.net],
    photo: "1594915440248-1e419eba6611",
    daysAgo: 26,
    body: [
      p(
        "SD-WAN promises simpler branch networking: central control, smarter use of links and faster rollout of new sites. The order of work decides whether the rollout delivers that or simply moves the complexity somewhere new.",
      ),
      h2("Plan policies before hardware"),
      p(
        "The appliances are the visible part of SD-WAN, but the value sits in the policies: which applications get priority, which links they use and how traffic is secured.",
      ),
      quote(
        "Most SD-WAN problems are policy problems that showed up after the hardware arrived.",
        "Telecel Global network team",
      ),
      h2("A sensible sequence"),
      steps([
        [
          "Audit links and traffic.",
          "Record what each site uses today and which applications matter most.",
        ],
        [
          "Define application policies.",
          "Agree priorities and fallbacks before configuring anything.",
        ],
        [
          "Pilot with representative sites.",
          "Include a large office, a small branch and a site with poor connectivity.",
        ],
        ["Roll out in waves.", "Keep each wave small enough to support well."],
        [
          "Extend to SD-LAN.",
          "Once the WAN is stable, bring the same control to local networks.",
        ],
      ]),
      h2("Security from the start"),
      p(
        "Branch traffic increasingly goes straight to cloud services. Security policies need to travel with it, so secure connectivity belongs in the design rather than in a later phase.",
      ),
      h3("Who runs it?"),
      p(
        "Network-as-a-Service models take day-to-day operations off internal teams while keeping visibility and policy control with the business.",
      ),
      takeaways([
        "Policies, not appliances, decide SD-WAN success.",
        "Pilot with a realistic mix of sites before scaling.",
        "Design security in from the first wave.",
      ]),
      p(
        `Explore ${a(service("network-enterprise-connectivity"), "Network &amp; Enterprise Connectivity")}.`,
      ),
    ],
  },
  {
    slug: "colocation-or-cloud-data-centre-capacity",
    title: "Colocation or cloud? Planning data centre capacity",
    summary:
      "When owning racks still makes sense, and how to combine colocation with cloud.",
    categories: [CAT.cloud],
    photo: "1584169417032-d34e8d805e8b",
    daysAgo: 31,
    body: [
      p(
        "Cloud did not make data centres disappear. For steady, specialised or latency-sensitive workloads, colocation remains a strong option, especially when it is connected directly to cloud platforms.",
      ),
      h2("When colocation fits"),
      ul([
        "Workloads with stable, predictable demand over several years",
        "Specialised hardware that cloud platforms do not offer",
        "Systems that must sit close to specific networks or users",
        "Data that has to stay in a particular location",
      ]),
      h2("Questions to answer first"),
      steps([
        [
          "How long will it run?",
          "Colocation rewards workloads with a long, steady life.",
        ],
        [
          "What does it connect to?",
          "Proximity to networks and clouds often matters more than the building itself.",
        ],
        [
          "Who operates it?",
          "Plan remote hands, maintenance and spares from the start.",
        ],
      ]),
      quote(
        "Colocation and cloud are not rivals. Connected well, they are two halves of one platform.",
        "Telecel Global data centre team",
      ),
      h2("Making both work together"),
      p(
        "Data centre services and direct connectivity into cloud platforms let colocated systems and cloud services share the same network policies, monitoring and security, so the split between them stays a technical detail rather than an operational burden.",
      ),
      takeaways([
        "Colocation suits steady, specialised and location-bound workloads.",
        "Connectivity decides how well colocation and cloud work together.",
        "Plan operations, not just space and power.",
      ]),
      p(
        `Learn more about ${a(service("cloud-data-centre"), "Cloud &amp; Data Centre Services")}.`,
      ),
    ],
  },
  {
    slug: "protecting-a2p-messaging-revenue",
    title: "Protecting A2P messaging traffic and revenue",
    summary:
      "Filtering, monitoring and routing controls that keep business messaging trusted.",
    categories: [CAT.voice, CAT.cyber],
    photo: "1555949963-ff9fe0c870eb",
    daysAgo: 36,
    body: [
      p(
        "Application-to-person (A2P) messaging carries one-time passwords, alerts and notifications that customers rely on every day. Unchecked traffic erodes both trust and revenue for operators and the businesses that send through them.",
      ),
      h2("Where the risks come from"),
      ul([
        "<strong>Grey routes</strong> that bypass agreed termination paths",
        "<strong>Spam and phishing</strong> that damage trust in every message",
        "<strong>Unusual spikes</strong> that signal fraud or misconfiguration",
      ]),
      h2("Controls that matter"),
      steps([
        [
          "Filter at the edge.",
          "Block known bad sources and content before they reach the network.",
        ],
        [
          "Monitor patterns.",
          "Watch volumes, destinations and timing for anything out of the ordinary.",
        ],
        [
          "Agree clear routing.",
          "Set routing and settlement terms with partners and enforce them.",
        ],
        [
          "Review regularly.",
          "Threats change; filters and rules should change with them.",
        ],
      ]),
      quote(
        "Every message that arrives on time and from the right sender protects the next one.",
        "Telecel Global messaging security team",
      ),
      h2("Security and messaging, together"),
      p(
        "Combining messaging operations with security monitoring gives operators and enterprises a shared view of their traffic, so suspicious activity is caught by the people best placed to act on it.",
      ),
      takeaways([
        "A2P traffic is valuable, which makes it a target.",
        "Filtering, monitoring and clear routing work best together.",
        "Shared visibility between messaging and security teams speeds response.",
      ]),
      p(
        `Explore ${a(service("interactions-voice-messaging"), "Interactions, Voice &amp; Messaging")} and ${a(service("cybersecurity"), "Cybersecurity")}.`,
      ),
    ],
  },
];
