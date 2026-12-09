/**
 * Use-case Insights articles for scripts/seed-use-case-insights.mjs: one
 * article per use case on /use-cases, tagged "Use Cases" so that page can
 * show them in its insights strip.
 *
 * Bodies use only the tags the CMS editor and sanitiser allow (p, h2, h3,
 * strong, em, a, ul, ol, li, blockquote, hr), so the articles stay editable
 * in the dashboard. Photos are free Unsplash License images, referenced by
 * their unsplash.com photo id.
 */

import { CAT } from "./seed-insights-content.mjs";

/** Must match USE_CASE_INSIGHT_CATEGORY in constants/blog-categories.ts. */
export const USE_CASE_TAG = "Use Cases";

const p = (text) => `<p>${text}</p>`;
const h2 = (text) => `<h2>${text}</h2>`;
const h3 = (text) => `<h3>${text}</h3>`;
const a = (href, text) => `<a href="${href}">${text}</a>`;
const ul = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
const steps = (items) =>
  `<ol>${items.map(([lead, rest]) => `<li><strong>${lead}</strong> ${rest}</li>`).join("")}</ol>`;
const takeaways = (items) => `<hr>${h2("Key takeaways")}${ul(items)}`;
const service = (slug) => `/services/${slug}`;
const caseLink = (slug) => `/use-cases#${slug}`;
const SALES = "/contact?intent=sales";

export const ARTICLES = [
  {
    slug: "operator-revenue-beyond-connectivity",
    title: "Growing operator revenue beyond connectivity",
    summary:
      "How international traffic, subscriber services and digital monetization add up to new commercial opportunity for operators.",
    categories: [CAT.voice, USE_CASE_TAG],
    photo: "KNQUEQwTCY4",
    daysAgo: 1,
    body: [
      p(
        "Connectivity is still the foundation of every operator business, but it is rarely where the next stage of growth comes from on its own. International traffic, value-added services, enterprise engagement and digital financial services each open a revenue line that sits on top of the network an operator already runs.",
      ),
      p(
        "This article looks at where those opportunities usually start, how they build on each other, and what it takes to turn them into lasting revenue rather than one-off launches.",
      ),
      h2("Four places growth usually starts"),
      ul([
        "<strong>International messaging and voice:</strong> carrying and terminating traffic across borders with quality and control.",
        "<strong>Subscriber services:</strong> value-added services that give subscribers more reasons to stay and spend.",
        "<strong>Enterprise engagement:</strong> helping businesses reach their customers over the operator's channels.",
        "<strong>Digital monetization:</strong> fintech and digital services that turn the subscriber base into new transactions.",
      ]),
      h2("Building one line on another"),
      p(
        "These revenue lines are strongest when they reinforce each other. Messaging traffic that is protected and well routed becomes a platform for enterprise engagement. Subscriber services that work well create the trust needed for digital payments. Planned together, each launch makes the next one easier.",
      ),
      h3("Start from the traffic you already carry"),
      p(
        "The fastest wins usually come from traffic and subscribers already on the network: improving routes, recovering value that leaks through unmanaged channels, and offering services to customers who are already engaged.",
      ),
      h3("Add services the market is asking for"),
      p(
        "From there, new services can be chosen by demand rather than by technology. A clear view of subscriber behaviour shows which services will be adopted, and which would only add complexity.",
      ),
      h2("Making growth repeatable"),
      steps([
        [
          "Measure the baseline.",
          "Know current traffic, revenue per service and where value is being lost before changing anything.",
        ],
        [
          "Prioritise by effort and return.",
          "Start with opportunities that use existing assets and can show results within a quarter.",
        ],
        [
          "Launch with operating support.",
          "Pair each new service with the monitoring, partners and processes needed to run it day to day.",
        ],
        [
          "Review and extend.",
          "Use what each launch teaches to shape the next one.",
        ],
      ]),
      takeaways([
        "Growth beyond connectivity builds on the network and subscribers an operator already has.",
        "Messaging, subscriber services, enterprise engagement and fintech reinforce each other when planned together.",
        "A measured baseline and operating support turn launches into lasting revenue.",
      ]),
      p(
        `See the ${a(caseLink("grow-international-revenue"), "Grow International Revenue use case")}, or ${a(SALES, "talk to our sales team")} about your growth priorities.`,
      ),
    ],
  },
  {
    slug: "omnichannel-customer-engagement-for-operators",
    title: "From campaigns to conversations: omnichannel customer engagement",
    summary:
      "Why APIs, omnichannel platforms and customer-value tools make every interaction more relevant, and how to get started.",
    categories: [CAT.voice, USE_CASE_TAG],
    photo: "6lvK6gHkhAA",
    daysAgo: 2,
    body: [
      p(
        "Customers move between SMS, chat apps, email, voice and self-service without thinking about it. Engagement that still runs as separate campaigns per channel feels disconnected to them, and is hard to measure for the business sending it.",
      ),
      p(
        "Omnichannel engagement joins those channels into one conversation, so each message builds on the last and reaches the customer where they actually respond.",
      ),
      h2("What changes with an omnichannel approach"),
      ul([
        "<strong>One view of the customer:</strong> interactions across channels are connected, not repeated.",
        "<strong>Relevant timing:</strong> messages are triggered by what the customer did, not by a fixed calendar.",
        "<strong>Channel fallback:</strong> if one channel goes unanswered, the next one picks up the conversation.",
        "<strong>Clear measurement:</strong> analytics show which interactions drive value across the whole journey.",
      ]),
      h2("The building blocks"),
      h3("CPaaS and APIs"),
      p(
        "Communication APIs let applications send and receive messages, calls and notifications directly, so engagement becomes part of the product rather than a separate tool.",
      ),
      h3("Customer value management"),
      p(
        "CVM and analytics tools decide which offer or message suits each customer, using behaviour and value rather than broad segments.",
      ),
      h3("Loyalty"),
      p(
        "Loyalty programmes give customers a reason to keep engaging, and give the business a clear signal of what they value.",
      ),
      h2("A practical starting point"),
      steps([
        [
          "Pick one journey.",
          "Choose a moment that matters, such as onboarding, a renewal or a bundle running low.",
        ],
        [
          "Connect the channels for it.",
          "Decide the primary channel and the fallback, and connect them through one platform.",
        ],
        [
          "Measure the outcome.",
          "Track the business result of the journey, not only delivery and open rates.",
        ],
        [
          "Expand journey by journey.",
          "Reuse the same platform and data for the next journey.",
        ],
      ]),
      takeaways([
        "Customers experience one conversation, so engagement should be designed as one.",
        "CPaaS, CVM, analytics and loyalty work best on a shared platform.",
        "Start with a single journey, measure it, then expand.",
      ]),
      p(
        `See the ${a(caseLink("modernize-customer-engagement"), "Modernize Customer Engagement use case")}, or explore ${a(service("interactions-voice-messaging"), "Interactions, Voice &amp; Messaging")}.`,
      ),
    ],
  },
  {
    slug: "securing-a2p-messaging-ecosystems",
    title: "Securing messaging ecosystems: firewall, operations and insight",
    summary:
      "How firewall technology, managed operations and traffic insight protect messaging traffic, recover value and improve control.",
    categories: [CAT.cyber, CAT.voice, USE_CASE_TAG],
    photo: "mT7lXZPjk7U",
    daysAgo: 3,
    body: [
      p(
        "Application-to-person messaging carries one-time passwords, alerts and notifications that customers depend on. The same channel attracts grey routes, spoofing and fraud, which cost operators revenue and put subscribers at risk.",
      ),
      p(
        "Securing it takes more than a single control. Firewall technology, managed operations and traffic insight each cover a different part of the problem.",
      ),
      h2("Three layers of protection"),
      h3("Firewall technology"),
      p(
        "An SMS firewall inspects traffic entering the network, blocks unauthorised and fraudulent messages, and makes sure legitimate A2P traffic arrives through the right commercial routes.",
      ),
      h3("Managed operations"),
      p(
        "Threats change constantly. A managed firewall service keeps rules, signatures and routing up to date, so protection keeps pace without adding to the operator's own workload.",
      ),
      h3("Traffic insight"),
      p(
        "Reporting on volumes, sources and blocked traffic shows where value was being lost, and gives commercial teams the evidence they need with partners.",
      ),
      h2("What operators gain"),
      ul([
        "<strong>Protected subscribers:</strong> fewer spam and fraud messages reaching customers.",
        "<strong>Recovered value:</strong> A2P traffic is billed through proper routes rather than leaking away.",
        "<strong>Better control:</strong> clear visibility of who is sending what over the network.",
        "<strong>Stronger partnerships:</strong> enterprises and aggregators trust a channel that is well run.",
      ]),
      h2("Getting started"),
      steps([
        [
          "Assess current traffic.",
          "Measure how much A2P traffic arrives through unmanaged routes today.",
        ],
        [
          "Deploy in monitoring mode.",
          "Observe traffic before blocking, so legitimate senders are not disrupted.",
        ],
        [
          "Enforce and refine.",
          "Turn on blocking in stages and tune rules with real traffic data.",
        ],
      ]),
      takeaways([
        "Messaging security needs firewall technology, managed operations and insight together.",
        "Protecting A2P traffic protects subscribers and recovers revenue at the same time.",
        "Monitor first, then enforce in stages.",
      ]),
      p(
        `See the ${a(caseLink("secure-messaging-traffic"), "Secure Messaging Traffic use case")}, or explore ${a(service("cybersecurity"), "Cybersecurity")}.`,
      ),
    ],
  },
  {
    slug: "scaling-across-markets-one-network",
    title: "Scaling across markets without multiplying complexity",
    summary:
      "Bringing international data, IP, cloud and managed networking into one coordinated engagement as you enter new markets.",
    categories: [CAT.net, USE_CASE_TAG],
    photo: "pmYoy3WaFPU",
    daysAgo: 4,
    body: [
      p(
        "Entering a new market should be about customers and opportunity, not about starting a new round of network procurement. Yet each new location often brings its own carriers, contracts and support arrangements, and complexity grows with every expansion.",
      ),
      p(
        "Coordinating international data, IP, cloud and managed networking as one engagement keeps each new market consistent with the ones before it.",
      ),
      h2("The building blocks of a multi-market network"),
      ul([
        "<strong>IPLC:</strong> dedicated international private circuits for predictable, high-priority traffic.",
        "<strong>IP Transit:</strong> reliable access to the global internet from every location.",
        "<strong>IP-VPN:</strong> secure private connectivity between sites, partners and data centres.",
        "<strong>SD-WAN:</strong> software-defined control that steers applications over the best available path.",
        "<strong>Cloud:</strong> direct, managed access to the platforms the business runs on.",
      ]),
      h2("Coordinate once, expand many times"),
      h3("A shared design"),
      p(
        "When the backbone, security policies and service levels are defined once, each new market connects to a known design instead of reshaping it.",
      ),
      h3("One point of accountability"),
      p(
        "A single engagement means one team owns delivery and support across markets, so incidents are resolved instead of passed between providers.",
      ),
      h2("Planning the next market"),
      steps([
        [
          "Define the target state.",
          "Agree how sites, clouds and partners should connect, and what each type of site needs.",
        ],
        [
          "Map current providers.",
          "Identify which links and contracts can be consolidated and which must stay for now.",
        ],
        [
          "Connect the new market to the design.",
          "Use the new location to prove the model before migrating existing sites.",
        ],
      ]),
      takeaways([
        "Every new market should connect to the same design, not create a new one.",
        "IPLC, IP Transit, IP-VPN, SD-WAN and cloud work best coordinated as one engagement.",
        "One accountable team keeps expansion fast and support simple.",
      ]),
      p(
        `See the ${a(caseLink("scale-across-markets"), "Scale Across Markets use case")}, or explore ${a(service("network-enterprise-connectivity"), "Network &amp; Enterprise Connectivity")}.`,
      ),
    ],
  },
  {
    slug: "building-resilient-infrastructure",
    title: "Building infrastructure ready for growth and disruption",
    summary:
      "How cloud, data centres, secure connectivity and cybersecurity combine to strengthen operational continuity.",
    categories: [CAT.cloud, CAT.cyber, USE_CASE_TAG],
    photo: "fImCPTZ026U",
    daysAgo: 5,
    body: [
      p(
        "Infrastructure is tested at two moments: when the business grows quickly, and when something goes wrong. Resilient infrastructure handles both, scaling with demand and continuing to operate through outages, attacks and disruption.",
      ),
      p(
        "Resilience is rarely one product. It comes from combining hosting, connectivity and security so that no single failure stops the business.",
      ),
      h2("The four ingredients"),
      ul([
        "<strong>Cloud:</strong> capacity that scales up and down with demand.",
        "<strong>Colocation and data centres:</strong> secure, well-connected facilities for critical systems.",
        "<strong>Cybersecurity:</strong> prevention, monitoring and response that keep threats from becoming outages.",
        "<strong>Satellite and diverse connectivity:</strong> alternative paths when terrestrial links fail.",
      ]),
      h2("Designing for continuity"),
      h3("Remove single points of failure"),
      p(
        "Critical services should have a primary path and a failover path, in different facilities or over different networks, with failover tested rather than assumed.",
      ),
      h3("Place workloads deliberately"),
      p(
        "Some systems belong in the cloud for flexibility; others belong in colocation for control and latency. Deciding workload by workload avoids both over-spend and fragility.",
      ),
      h3("Treat security as part of availability"),
      p(
        "A security incident is often an availability incident. Monitoring and response belong in the same continuity plan as backups and redundant links.",
      ),
      h2("A continuity review in four steps"),
      steps([
        [
          "List critical services.",
          "Identify what the business cannot run without, and for how long.",
        ],
        [
          "Trace their dependencies.",
          "Map the facilities, links and platforms each service relies on.",
        ],
        [
          "Close the gaps.",
          "Add failover paths, diverse connectivity or monitoring where a single failure would stop a service.",
        ],
        ["Test regularly.", "Rehearse failover so it works when it is needed."],
      ]),
      takeaways([
        "Resilience comes from combining cloud, data centres, connectivity and security.",
        "Every critical service needs a tested failover path.",
        "Security monitoring is part of continuity planning, not separate from it.",
      ]),
      p(
        `See the ${a(caseLink("build-resilient-infrastructure"), "Build Resilient Infrastructure use case")}, or explore ${a(service("cloud-data-centre"), "Cloud &amp; Data Centre")}.`,
      ),
    ],
  },
  {
    slug: "launching-new-digital-services",
    title: "From idea to market: launching new digital services",
    summary:
      "What it takes to build and launch connected, customer-facing services across IoT, VAS, fintech, content and eSIM.",
    categories: [CAT.iot, USE_CASE_TAG],
    photo: "i_MFw9yRmLU",
    daysAgo: 6,
    body: [
      p(
        "A good idea for a digital service is only the start. Getting it to market needs a platform to build on, partners to deliver it, and the operating support to run it once customers arrive.",
      ),
      p(
        "Whether the service is connected devices, subscriber content, payments or travel connectivity, the path from idea to launch follows the same stages.",
      ),
      h2("Services operators and enterprises are launching"),
      ul([
        "<strong>IoT:</strong> connected devices and the platforms that manage them across markets.",
        "<strong>VAS:</strong> value-added services that enrich the subscriber offer.",
        "<strong>Fintech:</strong> payments and financial services delivered over mobile.",
        "<strong>Content and digital services:</strong> entertainment and information that subscribers pay for.",
        "<strong>Travel eSIM:</strong> connectivity for travellers without a physical SIM.",
      ]),
      h2("Idea, build, launch"),
      h3("Idea: validate demand"),
      p(
        "Start with the customer problem and the market, not the technology. A clear business case decides which services are worth building first.",
      ),
      h3("Build: use a proven platform"),
      p(
        "Building on an existing platform shortens time to market and reduces risk compared with building every component from scratch.",
      ),
      h3("Launch: plan for operations"),
      p(
        "Billing, support, monitoring and partner management need to be ready on launch day. These are what turn a launch into a lasting service.",
      ),
      h2("Before you launch"),
      steps([
        [
          "Confirm the business case.",
          "Agree target customers, pricing and the result that defines success.",
        ],
        [
          "Choose platform and partners.",
          "Select what to build on and who delivers each part of the service.",
        ],
        [
          "Prepare operations.",
          "Set up billing, support and monitoring before the first customer signs up.",
        ],
        [
          "Launch, measure, iterate.",
          "Release to a first market, learn from real usage, then expand.",
        ],
      ]),
      takeaways([
        "Digital services succeed when platform, partners and operations are planned together.",
        "Validate demand before choosing technology.",
        "Operating support on launch day is what makes a service last.",
      ]),
      p(
        `See the ${a(caseLink("launch-new-digital-services"), "Launch New Digital Services use case")}, or explore ${a(service("iot-digital-services"), "IoT &amp; Digital Services")}.`,
      ),
    ],
  },
];
