import type { Site } from "./types";

export const site: Site = {
  profile: {
    name: "Ahmed Abdelrazek",
    greeting: "Hello, I'm Ahmed",
    title: "Forward Deployed Engineer",
    tagline:
      "I put AI into real workflows. My ticket triage for a food ordering platform auto-routes 70% of its support tickets.",
    photo: "/ahmed.jpg",
    about: [
      "I'm a customer-facing software engineer: I gather requirements, demo what I build, and support it after launch. I've built generative AI into real workflows, from support ticket triage to marketing automation, using Claude API tool calling, LangChain agents and MCP servers.",
      "I'm comfortable walking into code and products I didn't write. I took over a backend from an outsourced team and hardened it, and built a travel and visa platform end to end: website, operations dashboard and infrastructure.",
      "I didn't start in tech. I studied dentistry at Assiut University and worked as a dentist for almost three years. In 2023 I switched careers, joined ITI's 9-month program, and I've been building backends and full-stack systems ever since. Today I'm a senior backend engineer at Sahl Solutions, working on apps for the Saudi market.",
    ],
  },

  stats: [
    { value: "3 years", label: "shipping production systems" },
    { value: "6 products", label: "built" },
    {
      value: "5 payment gateways",
      label: "integrated: Tap, MyFatoorah, Tamara, Stripe, PayTabs",
    },
  ],

  skills: [
    "Node.js",
    "NestJS",
    "TypeScript",
    "PostgreSQL",
    "MongoDB",
    "MySQL",
    "Redis",
    "BullMQ",
    "AWS",
    "Docker",
    "React",
    "Next.js",
    "Claude API",
    "LangChain",
    "MCP",
    "RAG",
    "LLM evals",
    "Grafana",
  ],

  projects: [
    {
      slug: "camino",
      featured: { order: 2, headline: "Bookings, visas and payments on one platform, built end to end" },
      name: "Camino",
      anonymous: false,
      role: "Lead Full Stack Engineer",
      period: "Mar 2026 – Nov 2026",
      liveUrl: "https://camino-sa.com",
      summary: "Travel and visa platform for a Riyadh-based travel company.",
      problem:
        "A Riyadh travel company running group trips and visa applications needed one platform for bookings, payments and visa processing.",
      built: [
        "Gathered requirements from the Camino team, demoed features, automated manual work and supported users after launch.",
        "Visa application system built from scratch: a 9-stage processing pipeline, an operations dashboard and WhatsApp status updates.",
        "Visa photo capture with in-browser face detection (MediaPipe) that checks quality and crops to the required size.",
        "An MCP server that lets the team ask an AI assistant about trips, bookings, visas and payments, read-only.",
        "Booking and payments with deposits, installments, coupons and a wallet, on MyFatoorah and Tamara, synced to Daftra.",
      ],
      stack: [
        "Node.js",
        "Express",
        "MySQL",
        "React",
        "TypeScript",
        "Tailwind",
        "MCP",
        "DigitalOcean",
      ],
    },
    {
      slug: "droobna",
      featured: { order: 3, headline: "An outsourced backend, taken over and hardened" },
      name: "Droobna",
      anonymous: false,
      role: "Backend Engineer · Sahl Solutions",
      period: "Aug 2026 – present",
      liveUrl: "https://droobnasa.com/",
      summary:
        "Ride-hailing app for the Saudi market that also runs food delivery on the same drivers.",
      problem:
        "The client's backend had been built by an outsourced team. I took it over and had to harden it before building new features on it.",
      built: [
        "Security hardening across the API and realtime layer, with rate limiting and fare calculation on the server.",
        "Per-admin permissions with an audit log of every admin action.",
        "Ride analytics on Saudi local time with Excel export.",
        "A notification feed with deep links and read state.",
        "An OpenAPI spec generated from the Express routes and Zod schemas.",
      ],
      stack: [
        "Node.js",
        "Express",
        "PostgreSQL",
        "Prisma",
        "Redis",
        "BullMQ",
        "Socket.IO",
        "Zod",
      ],
    },
    {
      slug: "saldwich",
      featured: { order: 1, headline: "AI triage that auto-routes 70% of support tickets" },
      name: "Saldwich",
      anonymous: false,
      role: "Backend Engineer · Sahl Solutions",
      period: "Aug 2026 – present",
      liveUrl: "https://saldwich.com/ar",
      summary:
        "Food ordering, loyalty, wallet and AI support triage for a Saudi restaurant chain.",
      problem:
        "Support tickets need routing, and money moves between the POS, the payment gateway and the wallet, where every flow has to stay correct when webhooks fail or arrive twice.",
      built: [
        "AI support-ticket triage on the Claude API with tool calling, a prompt-injection check and a test set every prompt change must pass.",
        "Loyalty points with an expiry ledger, and a customer wallet.",
        "POS (Foodics) and payment (Tap, Apple Pay) integrations with idempotent, HMAC-verified webhooks and retries.",
        "In-app Stories CMS and abandoned-cart reminders.",
      ],
      result:
        "The platform migrated its order and points history with zero loss.",
      stack: ["NestJS", "MongoDB", "Redis", "BullMQ", "AWS", "Claude API"],
    },
    {
      slug: "tryautomatik",
      name: "Tryautomatik",
      anonymous: false,
      role: "Backend Engineer · Scalvo",
      period: "Jun 2025 – Jul 2026",
      liveUrl: "https://tryautomatik.com/",
      summary: "AI marketing agent that works across a user's ad platforms.",
      problem:
        "The agent had to act on users' ad accounts, not just answer questions about them.",
      built: [
        "Worked directly with clients to gather requirements, demo new features and collect feedback.",
        "Replaced direct marketing API integrations with LangChain tools, so the agent calls external APIs on the user's behalf.",
        "A queue-based pipeline handling tens of thousands of marketing API documents a day.",
        "Fixed N+1 queries and batched requests to cut response time.",
        "Stripe subscription billing.",
      ],
      stack: ["NestJS", "PostgreSQL", "React", "LangChain", "Stripe"],
    },
    {
      slug: "adlyfy",
      name: "Adlyfy",
      anonymous: false,
      role: "Backend Engineer · Scalvo",
      period: "Jun 2025 – Jul 2026",
      summary:
        "Marketing API platform that connects Google, Meta and TikTok ads in one place.",
      problem:
        "Agencies work across ad platforms that each have their own API, limits and data shape, and needed one layer over all of them.",
      built: [
        "Turned clients' manual processes into product features and supported them after launch.",
        "A portal and API layer over the Google, Meta and TikTok marketing APIs.",
        "Redis caching, job queues and rate limiting to stay inside each platform's limits.",
        "AWS setup (ECR, ALB across two instances) with rolling deploys for zero downtime.",
        "Observability with Grafana Cloud.",
      ],
      result: "The infrastructure and observability went on to power 3 products.",
      stack: [
        "NestJS",
        "PostgreSQL",
        "MongoDB",
        "React",
        "Redis",
        "AWS",
        "Grafana",
      ],
    },
    {
      slug: "food-safety",
      name: "Food safety compliance platform",
      anonymous: true,
      role: "Main Backend Developer · Sahl Solutions",
      period: "Sep 2026 – present",
      summary:
        "Multi-tenant SaaS for running food safety audits across branches and kitchens.",
      problem:
        "Each customer company needs its own data, roles and audit templates, plus a mobile app for inspectors.",
      built: [
        "Multi-tenancy with a deny-by-default permissions model.",
        "An audit checklist engine with weighted scoring.",
        "Scheduling that respects each country's time zone, and the inspectors' mobile API.",
        "OCR on supplier invoices with Google Cloud Vision, plus PDF and Excel reports.",
      ],
      stack: ["NestJS", "PostgreSQL", "TypeORM", "Google Cloud Vision"],
    },
  ],

  capabilities: [
    {
      title: "AI",
      items: [
        "AI in real business workflows",
        "Claude API and tool calling",
        "LangChain agents and RAG",
        "MCP servers",
        "Evals and prompt-injection guarding",
      ],
    },
    {
      title: "Full-stack",
      items: [
        "Products from requirements to production",
        "React and Next.js portals",
        "Admin and operations dashboards",
        "Deploys on AWS, DigitalOcean and Vercel",
      ],
    },
    {
      title: "Backend",
      items: [
        "APIs and data models",
        "Integrations: payments, POS and accounting",
        "Webhooks and queues",
        "Multi-tenancy and permissions",
        "Observability with Grafana",
      ],
    },
  ],

  experience: [
    {
      company: "Sahl Solutions",
      headlines: ["70% of support tickets auto-routed", "Order and points history migrated with zero loss"],
      title: "Senior Software Engineer",
      period: "Aug 2026 – present",
      line: "Backend for client apps in Saudi Arabia: ride-hailing, food ordering and food safety.",
    },
    {
      company: "Camino",
      headlines: ["Travel and visa platform built end to end", "Claude can read bookings through an MCP server"],
      title: "Lead Full Stack Engineer",
      period: "Mar 2026 – Nov 2026",
      line: "Built a travel and visa platform end to end: API, website, operations dashboard and servers.",
    },
    {
      company: "Scalvo (Otomatika.ai)",
      headlines: ["Infrastructure that powers 3 products", "Zero-downtime rolling deploys"],
      title: "Software Engineer",
      period: "Jun 2025 – Jul 2026",
      line: "Worked directly with clients on AI marketing products: ad platform integrations, AI reports and an AI agent.",
    },
    {
      company: "Red Software Development",
      headlines: ["Owned a bill-splitting app's backend and dashboard"],
      title: "Software Engineer",
      period: "Jun 2024 – May 2025",
      line: "Full-stack web apps for UK clients, including payments with Stripe, GoCardless and Clover.",
    },
    {
      company: "Upwork",
      title: "Freelance Developer",
      period: "Jan 2024 – Jun 2025",
      line: "Full-stack web apps for freelance clients.",
    },
  ],

  offers: [
    {
      title: "Put AI into your workflow",
      detail:
        "LLM features, agents and MCP servers that work with your real data and tools.",
    },
    {
      title: "Take your product to production",
      detail:
        "From requirements to live: APIs, dashboards, integrations and deploys.",
    },
    {
      title: "Take over an existing codebase",
      detail:
        "Performance, security and monitoring for software you inherited.",
    },
  ],

  contact: {
    email: "ahmedrazek97@gmail.com",
    phone: "+20 100 503 8893",
    linkedin: "https://www.linkedin.com/in/ahmed-abdelrazek-khalifa/",
    github: "https://github.com/ahmedrazek",
    cvPath: "/ahmed-abdelrazek-cv.pdf",
    cvUrl: "https://drive.google.com/file/d/1cpMMkB6OkLKo5CNA4G23HJ_WGRAOhzkN/view",
  },
};
