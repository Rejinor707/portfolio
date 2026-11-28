// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: "Rejin O R",
  initials: "RO",
  role: "Senior Full Stack Developer",
  // Titles the hero cycles through with the typing animation (first one shows first).
  typedRoles: ["Senior Full Stack Developer", "BigCommerce Specialist", "SaaS Platform Builder", "React · FastAPI · Django"],
  tagline: "BigCommerce & SaaS · React · FastAPI · Django",
  location: "Kalpetta, Kerala, India",
  remote: "Open to remote",
  email: "rejinor707@gmail.com",
  phone: "+91 8139063707",
  linkedin: "https://linkedin.com/in/rejin-o-r",
  github: "https://github.com/Rejinor707",
  // TODO: put your photo in /public (e.g. public/profile.jpg) and set "/profile.jpg"
  photo: "",
  resume: "/Rejin_OR_Resume.pdf",
  summary:
    "Senior Full Stack Developer with 6+ years in e-commerce, including 5+ years building on BigCommerce. I lead development of Seller Tools at Neopraxis Innovations, an AI-powered SaaS suite of 12+ BigCommerce apps behind a single store connection, and have delivered storefronts and integrations for brands including Nextbase, Pearson, Saint-Gobain and ZAGG.",
};

export const stats = [
  { value: "6+", label: "years in e-commerce" },
  { value: "5+", label: "years on BigCommerce" },
  { value: "12+", label: "SaaS apps in one suite" },
  { value: "6", label: "brands shipped for" },
];

export const featured = {
  name: "Seller Tools",
  kicker: "Product · Neopraxis Innovations",
  description:
    "An AI-powered SaaS suite of 12+ BigCommerce apps sharing one store connection: order automation, inventory & bundle sync, shipping connectors, fraud screening, B2B workflows and store utilities. Live in production with Nextbase and Formex Swiss Watches.",
  points: [
    "Platform core on Django + PostgreSQL (SaaS Pegasus), hosting the shared front end for every app",
    "Decoupled, microservices-based app boilerplate: React front end, FastAPI services, MongoDB",
    "Secure OAuth app installation and AES-256 encryption for stored merchant credentials",
    "AI-powered chat that lets merchants drive BigCommerce workflows in natural language",
  ],
  stack: ["Django", "PostgreSQL", "React", "FastAPI", "MongoDB", "OAuth", "AI chat"],
};

export const experience = [
  {
    company: "Neopraxis Innovations Pvt Ltd",
    place: "Kalpetta, Wayanad",
    roles: [
      { title: "Senior Software Developer", period: "Apr 2023 – Present" },
      { title: "Software Developer", period: "Apr 2021 – Mar 2023" },
    ],
    points: [
      "Lead development of Seller Tools, a SaaS suite of 12+ BigCommerce apps, and took it to production with two clients.",
      "Built and maintained high-traffic BigCommerce storefronts: custom Stencil themes, widgets, checkout customisations and third-party integrations.",
      "Built React + GraphQL features: bundle builders, parent-child product relationships, cart upgrades and PDP enhancements.",
      "Built an Ingram Micro middleware connector syncing orders, shipment updates and inventory via scheduled jobs and token auth.",
      "Developed Python/Flask apps and middleware for video, firmware, coupon and integration workflows.",
      "Improved storefront performance and resolved production issues using monitoring tools such as Noibu.",
    ],
  },
  {
    company: "Getezi",
    place: "Kochi, Kerala",
    roles: [{ title: "Software Developer", period: "Sep 2019 – Dec 2020" }],
    points: [
      "Led front-end development of an e-commerce site in HTML, CSS and JavaScript with responsive, shopping-focused pages.",
      "Worked with designers and back-end developers to ship features; fixed performance bottlenecks to improve page-load time.",
    ],
  },
];

// TODO: confirm each `url` points to the right live store; leave "" to hide the link.
export const projects = [
  {
    name: "Nextbase",
    sector: "Dash cams",
    url: "https://www.nextbase.com",
    description:
      "React/GraphQL Bundle Builder and exclusive bundle templates, rule-based cart upgrades on the Cart API, PDP redesign, a Safety Portal and Video Hub, and automated firmware & manual pages fed from the Nextbase API.",
    stack: ["React", "GraphQL", "Handlebars", "Flask", "MongoDB", "Google Maps API"],
  },
  {
    name: "Pearson",
    sector: "Education publishing",
    url: "",
    description:
      "Revamped Home, PLP, PDP and Cart; built GraphQL parent-child product relationships and a unified PDP for digital and print products; redesigned the cart for a smoother checkout.",
    stack: ["Stencil", "GraphQL", "Handlebars"],
  },
  {
    name: "Saint-Gobain",
    sector: "B2B building materials",
    url: "",
    description:
      "B2B order management in the BigCommerce Buyer Portal, custom buyer/seller roles, custom login and B2B landing pages, and third-party API integrations for order data.",
    stack: ["BigCommerce B2B", "Buyer Portal", "REST APIs"],
  },
  {
    name: "Formex Swiss Watches",
    sector: "Luxury watches",
    url: "https://www.formexwatch.com",
    description:
      "New Home, PLP, PDP and Cart with Page Builder and Stencil; dynamic PDP for dial variants with accessory upsell; Google Maps dealer locator; Flask + MongoDB coupon app in global e-checkout.",
    stack: ["Stencil", "Page Builder", "Flask", "MongoDB", "Google Maps API"],
  },
  {
    name: "TileWarehouse",
    sector: "Home & tiles",
    url: "",
    description:
      "React/GraphQL features, Widget Builder widgets (home carousel, advice centre migrated from WordPress), rule-based PLP sample requests, dynamic sales badges and a custom checkout calendar.",
    stack: ["React", "GraphQL", "Widget Builder"],
  },
  {
    name: "ZAGG",
    sector: "Mobile accessories",
    url: "https://www.zagg.com",
    description:
      "Homepage widgets (bento boxes, banners, hero carousels) with Widget CLI/API, cart and PLP workflow fixes, local AWS testing with LocalStack, production issues triaged through Noibu.",
    stack: ["Widget CLI/API", "LocalStack", "Noibu"],
  },
];

export const skills = [
  {
    group: "BigCommerce",
    items: ["Stencil", "Handlebars", "Widget Builder", "Widget CLI/API", "Page Builder", "Cart API", "GraphQL Storefront API", "REST Management API", "Webhooks", "Custom checkout", "B2B"],
  },
  {
    group: "Back end",
    items: ["Python", "FastAPI", "Django", "SaaS Pegasus", "Flask", "Node.js", "Express.js", "REST APIs", "OAuth", "Middleware"],
  },
  { group: "Front end", items: ["React.js", "JavaScript", "HTML", "CSS", "Tailwind CSS"] },
  { group: "Data & cloud", items: ["PostgreSQL", "MongoDB", "AWS (LocalStack)", "Dropbox API", "Google Maps API"] },
  { group: "Architecture", items: ["Multi-app SaaS", "Decoupled FE/BE", "Microservices", "Integration connectors"] },
  { group: "AI & tools", items: ["Claude Code", "GitHub Copilot", "Cursor", "ChatGPT", "Gemini", "Git", "GitHub", "Bitbucket", "Noibu"] },
];

export const education = [
  { degree: "Master of Computer Applications (MCA)", school: "Amrita School of Arts & Science, Kochi", year: "2019" },
  { degree: "BSc Computer Science", school: "IHRD Model College, Meenangadi, Wayanad", year: "2016" },
];
