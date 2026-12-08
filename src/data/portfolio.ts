export type ProjectTier = "client" | "product" | "concept";

export interface ProjectComponent {
  name: string;
  status?: string;
  details: string[];
}

export interface ProjectCaseStudy {
  id: string;
  tier: ProjectTier;
  tierLabel: string;
  title: string;
  industry: string;
  location?: string;
  role: string;
  statusNote?: string;
  tagline: string;
  summary: string;
  components: ProjectComponent[];
  stack: string[];
  liveUrl?: string;
}

export interface ExperienceItem {
  id: string;
  type: "Independent Practice" | "Client Engagement" | "Personal Product";
  role: string;
  organization: string;
  location?: string;
  periodLabel: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface CapabilityGroup {
  category: string;
  description: string;
  items: string[];
}

export const portfolioData = {
  profile: {
    name: "Chris Otasowie",
    fullName: "Christian Otasowie",
    handle: "chris.otaxtechnologies.com",
    websiteUrl: "https://chris.otaxtechnologies.com/",
    brand: "OTAX Technologies",
    brandUrl: "https://otaxtechnologies.com/",
    contacts: "https://contacts.otaxtechnologies.com/",
    title: "Fullstack Software Engineer & AI Automation Engineer",
    location: "Nigeria",
    availability: "Available for engineering & AI automation engagements",
    headline: "I build products and automate the busywork.",
    subheadline:
      "I work with businesses to turn ideas into working software, build reliable digital systems and automate processes that would otherwise consume valuable time.",
    email: "chris@otaxtechnologies.com",
    industries: [
      "Food delivery & restaurant tech",
      "Fuel & mobility tech",
      "CRM & business operations",
      "E-commerce & digital publishing",
      "Consumer-facing applications",
      "AI-powered business automation",
    ],
    socials: {
      contacts: "https://contacts.otaxtechnologies.com/",
      brand: "https://otaxtechnologies.com/",
      github: "https://github.com/crisowie",
      linkedin: "https://www.linkedin.com/in/christian-otasowie-074820355/",
    },
  },

  about: [
    "Technology has always been more interesting to me when it solves an actual problem.",
    "I'm Chris Otasowie, a fullstack software engineer and AI automation engineer. I work with businesses and growing companies to design, build and maintain software systems that improve how they operate.",
    "My work spans multiple industries and product types. I've contributed to the engineering of a multi-sided food delivery ecosystem with KinEats Congo, built mobile applications and payment integrations for FuelSave, architected CRM and outreach infrastructure through Northstar CRM, and delivered digital commerce platforms for clients.",
    "I work across the entire engineering lifecycle—understanding business requirements, translating them into a technical architecture, building frontend and mobile applications, developing backend services, integrating payment and third-party APIs, and deploying reliable infrastructure.",
    "Beyond traditional software development, I work with AI agents and workflow automation to help businesses reduce repetitive manual work and build smarter operational processes.",
    "Through OTAX Technologies, I continue building software products and practical technology solutions. Good software should do more than look impressive—it should work reliably, solve real problems, and make a measurable difference.",
  ],

  projects: [
    // 1. Featured Client Engagements
    {
      id: "kineats-congo",
      tier: "client",
      tierLabel: "Featured Client Engagement",
      title: "KinEats Congo",
      industry: "Food Delivery & Restaurant Technology",
      location: "Kinshasa, Democratic Republic of the Congo",
      role: "Fullstack Software Engineer / Product Engineer",
      statusNote:
        "Restaurant & Customer apps developed · Rider app in a separate development phase",
      tagline:
        "Multi-sided food delivery and restaurant technology ecosystem connecting restaurants, customers, and riders.",
      summary:
        "Engineered a coordinated multi-application platform covering restaurant onboarding and operations, customer food discovery and ordering, shared NestJS/Supabase backend services, and payment ecosystem planning.",
      components: [
        {
          name: "Restaurant Management Application (PWA)",
          status: "Developed",
          details: [
            "Restaurant onboarding, authentication, and management interface",
            "Operational workflows and restaurant-facing Progressive Web App",
            "Restaurant digital presence, administration, and customer management scope",
          ],
        },
        {
          name: "Customer Ordering Application",
          status: "Developed",
          details: [
            "Customer-facing food ordering experience and restaurant discovery",
            "End-to-end food ordering workflows and client application architecture",
          ],
        },
        {
          name: "Rider Application",
          status: "Separate development phase",
          details: [
            "Dedicated rider-facing mobile application for delivery management",
            "Rider operations and order fulfilment workflows",
          ],
        },
        {
          name: "Restaurant SaaS & Retention Scope",
          status: "Platform scope",
          details: [
            "Broader restaurant SaaS capabilities including customer retention and re-engagement",
            "Planned promotional campaigns, birthday offers, and push/email notification workflows",
          ],
        },
        {
          name: "Backend & Payment Architecture",
          status: "Core infrastructure",
          details: [
            "NestJS API architecture, Supabase, PostgreSQL, and cross-app authentication",
            "Card payment considerations and M-Pesa integration requirements",
          ],
        },
      ],
      stack: ["NestJS", "Supabase", "PostgreSQL", "TypeScript", "PWA", "M-Pesa"],
    },
    {
      id: "fuelsave",
      tier: "client",
      tierLabel: "Featured Client Engagement",
      title: "FuelSave",
      industry: "Fuel Technology & Mobility",
      role: "Fullstack Software Engineer",
      statusNote:
        "M-Pesa Daraja STK Push integrated in sandbox environment (non-production)",
      tagline:
        "Fuel technology platform spanning driver mobile apps, station apps, administrative dashboards, and payment workflows.",
      summary:
        "Contributed across mobile application development, backend services, database infrastructure, and M-Pesa Daraja payment workflows for drivers, fuel stations, and platform administrators.",
      components: [
        {
          name: "Driver Mobile Application",
          details: [
            "React Native & Expo mobile experience for driver operational workflows",
            "Integrated with shared backend services and authentication",
          ],
        },
        {
          name: "Fuel Station Application",
          details: [
            "Station-facing operational workflows and fuel station payout request functionality",
          ],
        },
        {
          name: "Founder & Administrative Dashboard",
          details: [
            "Centralized administrative management capabilities across drivers, stations, and transactions",
          ],
        },
        {
          name: "Backend & M-Pesa Sandbox Integration",
          details: [
            "NestJS backend deployed on Railway with Supabase database and auth",
            "M-Pesa Daraja API integration with STK Push tested in the sandbox environment",
          ],
        },
      ],
      stack: [
        "React Native",
        "Expo",
        "NestJS",
        "Supabase",
        "Railway",
        "M-Pesa Daraja API",
      ],
    },
    {
      id: "author-ecommerce",
      tier: "client",
      tierLabel: "Featured Client Engagement",
      title: "Independent Client — Publishing & E-commerce",
      industry: "Publishing & Digital Commerce",
      role: "Fullstack Developer",
      tagline:
        "Fullstack author storefront, digital book delivery dashboard, and dedicated administration platform.",
      summary:
        "Built a dual-application publishing and e-commerce system enabling readers to discover and purchase books via Paystack and access digital editions, paired with a private admin dashboard.",
      components: [
        {
          name: "Customer Storefront & Reader Portal",
          details: [
            "Author profile, biography, book catalogue, and shopping cart",
            "Paystack checkout, Google OAuth customer authentication, and purchased books dashboard",
            "Digital book access, contact form, and newsletter functionality",
          ],
        },
        {
          name: "Administration Application",
          details: [
            "Dedicated admin dashboard for book catalogue management",
            "Customer, purchase, and contact submission management workflows",
          ],
        },
      ],
      stack: ["Supabase", "Paystack", "Google OAuth", "Resend", "TypeScript"],
    },

    // 2. Independently Developed Products
    {
      id: "northstar-crm",
      tier: "product",
      tierLabel: "Independently Developed Product",
      title: "Northstar CRM",
      industry: "SaaS / CRM / Business Automation",
      role: "Product Architect & Fullstack Engineer",
      tagline:
        "All-in-one CRM, sales pipeline, and multi-channel outreach platform built for structured follow-up.",
      summary:
        "Independently designed and engineered a SaaS CRM bringing together prospecting, pipeline tracking, email outreach, reply handling, and communication modules.",
      components: [
        {
          name: "CRM & Pipeline Core",
          details: [
            "Contact management, opportunities, sales pipeline, and pipeline history",
            "Task and job management, follow-up workflows, CSV importing, and workspace analytics",
          ],
        },
        {
          name: "Outreach & Communication Modules",
          details: [
            "Email outreach and email reply management via Gmail OAuth, Resend, and AWS SES options",
            "SMS and voice backend modules with NestJS, Supabase, PostgreSQL, and Railway",
          ],
        },
      ],
      stack: [
        "NestJS",
        "Supabase",
        "PostgreSQL",
        "Railway",
        "Gmail OAuth",
        "Resend",
        "AWS SES",
      ],
    },
    {
      id: "oyatopup",
      tier: "product",
      tierLabel: "Independently Developed Product",
      title: "OyaTopup",
      industry: "Consumer Fintech / VTU & Bill Payments",
      role: "Product Builder & Mobile Engineer",
      statusNote: "Under development",
      tagline:
        "Consumer-focused mobile application for airtime, mobile data, bill payments, and gift cards.",
      summary:
        "A consumer VTU and bill payment product initiative focused on fast wallet funding, everyday utility payments, and transparent transaction tracking.",
      components: [
        {
          name: "Planned Capabilities",
          status: "Under development",
          details: [
            "Airtime, mobile data, bill payments, and gift cards",
            "Wallet funding, transaction history, and customer support",
          ],
        },
        {
          name: "Technical Direction",
          details: [
            "React Native with Expo Router, Supabase, Paystack, and VTU provider integrations",
          ],
        },
      ],
      stack: ["React Native", "Expo Router", "Supabase", "Paystack"],
    },
    {
      id: "otax-technologies",
      tier: "product",
      tierLabel: "Parent Technology Brand",
      title: "OTAX Technologies",
      industry: "Software Engineering & AI Automation",
      role: "Founder & Principal Engineer",
      tagline:
        "Parent technology brand focused on fullstack software engineering, AI automation, and business systems.",
      summary:
        "The umbrella technology brand through which Chris partners with businesses to build custom software products, automate operational workflows, and deploy scalable systems.",
      components: [
        {
          name: "Core Focus Areas",
          details: [
            "Custom web, mobile, and backend software engineering",
            "AI workflow automation, agentic systems, and business process integration",
          ],
        },
      ],
      stack: ["Fullstack Engineering", "AI Automation", "Business Systems"],
      liveUrl: "https://otaxtechnologies.com/",
    },

    // 3. Additional Concepts
    {
      id: "unimart",
      tier: "concept",
      tierLabel: "Additional Product Concept",
      title: "UniMart",
      industry: "Campus E-commerce",
      role: "Product Concept",
      statusNote: "Product concept",
      tagline:
        "Structured campus marketplace concept for university students to buy and sell within campus communities.",
      summary:
        "Designed as a focused marketplace model to bring trust, discovery, and structure to peer-to-peer commerce inside university ecosystems.",
      components: [
        {
          name: "Concept Scope",
          status: "Concept",
          details: [
            "Campus-scoped listings and structured student buyer/seller workflows",
          ],
        },
      ],
      stack: ["Marketplace Architecture", "Product Design"],
    },
  ] satisfies ProjectCaseStudy[],

  experience: [
    {
      id: "exp-otax",
      type: "Independent Practice",
      role: "Independent Fullstack Software Engineer & AI Automation Engineer",
      organization: "OTAX Technologies / Independent Engineering Engagements",
      location: "Nigeria · Remote",
      periodLabel: "Ongoing Practice",
      summary:
        "Working directly with businesses, startups, and growing companies to design, build, integrate, and maintain software products and automated operational systems.",
      highlights: [
        "Build complete web, mobile, and Progressive Web Applications alongside backend REST APIs and PostgreSQL/Supabase databases.",
        "Design administrative dashboards, authentication systems, and payment gateway integrations (Paystack, M-Pesa).",
        "Integrate AI services, RAG pipelines, and n8n workflow automations to eliminate repetitive operational busywork.",
        "Deploy, maintain, and extend existing software systems and cloud infrastructure.",
      ],
      stack: [
        "TypeScript",
        "Next.js",
        "React Native",
        "NestJS",
        "Supabase",
        "PostgreSQL",
        "n8n",
      ],
    },
    {
      id: "exp-kineats",
      type: "Client Engagement",
      role: "Fullstack Software Engineer / Product Engineer",
      organization: "KinEats Congo",
      location: "Kinshasa, Democratic Republic of the Congo",
      periodLabel: "Client Engagement",
      summary:
        "Working on the engineering of a multi-sided food delivery ecosystem connecting restaurants, customers, and delivery riders across interconnected applications and backend services.",
      highlights: [
        "Built the restaurant management PWA (onboarding, authentication, operational workflows) and customer-facing food discovery & ordering application.",
        "Architected shared NestJS APIs, Supabase/PostgreSQL schemas, and cross-application authentication.",
        "Scoped restaurant SaaS retention workflows (promotions, birthday offers, notifications) and card/M-Pesa payment requirements; rider mobile app is in a separate development phase.",
      ],
      stack: ["NestJS", "Supabase", "PostgreSQL", "PWA", "TypeScript", "M-Pesa"],
    },
    {
      id: "exp-fuelsave",
      type: "Client Engagement",
      role: "Fullstack Software Engineer",
      organization: "FuelSave",
      location: "Client Engagement",
      periodLabel: "Client Engagement",
      summary:
        "Contributed to the engineering of a fuel technology platform involving driver and station mobile applications, administrative systems, and payment integrations.",
      highlights: [
        "Developed across React Native / Expo mobile apps for drivers and fuel stations, plus the founder/admin dashboard.",
        "Built NestJS backend services deployed on Railway backed by Supabase database and authentication.",
        "Implemented fuel station payout request workflows and M-Pesa Daraja API STK Push integration in the sandbox environment.",
      ],
      stack: [
        "React Native",
        "Expo",
        "NestJS",
        "Supabase",
        "Railway",
        "M-Pesa Daraja",
      ],
    },
    {
      id: "exp-northstar",
      type: "Personal Product",
      role: "Product Architect & Fullstack Engineer",
      organization: "Northstar CRM",
      location: "Independent Product",
      periodLabel: "Personal Product",
      summary:
        "Independently designed and built a SaaS CRM unifying sales pipeline management, prospecting, email outreach, reply management, and automated follow-up workflows.",
      highlights: [
        "Engineered contact, opportunity, pipeline history, task/job management, CSV import, and workspace analytics.",
        "Integrated Gmail OAuth, Resend, AWS SES options, and SMS/voice backend modules on NestJS, Supabase, PostgreSQL, and Railway.",
      ],
      stack: [
        "NestJS",
        "Supabase",
        "PostgreSQL",
        "Railway",
        "Gmail OAuth",
        "Resend",
        "AWS SES",
      ],
    },
    {
      id: "exp-author",
      type: "Client Engagement",
      role: "Fullstack Developer",
      organization: "Independent Client Engagement — Publishing & E-commerce",
      location: "Client Engagement",
      periodLabel: "Client Engagement",
      summary:
        "Engineered a digital publishing and book commerce platform consisting of a customer storefront/reader portal and a dedicated administration application.",
      highlights: [
        "Built author profile, book catalogue, shopping cart, Paystack checkout, Google OAuth, purchased books dashboard, digital book access, contact form, and newsletter.",
        "Delivered a separate admin dashboard for managing books, customers, purchases, and contact submissions using Supabase and Resend.",
      ],
      stack: ["Supabase", "Paystack", "Google OAuth", "Resend", "TypeScript"],
    },
  ] satisfies ExperienceItem[],

  capabilities: [
    {
      category: "Software Development",
      description:
        "End-to-end product engineering across web, mobile, APIs, databases, and third-party integrations.",
      items: [
        "Web Application Development",
        "Mobile App Development (React Native / Expo)",
        "Progressive Web Applications (PWA)",
        "Backend Engineering (NestJS / FastAPI / Node.js)",
        "Python & TypeScript",
        "REST APIs",
        "Database Architecture",
        "Authentication Systems",
        "Payment Integrations (Paystack / M-Pesa)",
        "Third-Party API Integrations",
        "Application Maintenance & Extension",
      ],
    },
    {
      category: "AI Engineering & Automation",
      description:
        "Intelligent workflows and agentic systems that eliminate repetitive operational work.",
      items: [
        "n8n Workflow Automation",
        "AI Agents",
        "Retrieval-Augmented Generation (RAG)",
        "LangChain",
        "QLoRA",
        "AI-Powered Business Workflows",
        "API Integrations",
        "Process Automation",
      ],
    },
    {
      category: "Infrastructure & Data",
      description:
        "Cloud deployment, managed databases, and reliable production hosting.",
      items: [
        "Docker",
        "Railway",
        "Vercel",
        "Cloudflare",
        "Supabase",
        "PostgreSQL",
        "Deployment & Infrastructure Management",
      ],
    },
  ] satisfies CapabilityGroup[],
};
