import { EventItem } from '../types';

export const EVENTS_DATA: EventItem[] = [
  {
    id: 'evt-01',
    slug: 'mastering-azure-openai-copilot-studio',
    title: 'Mastering Azure OpenAI & Copilot Studio',
    category: 'Workshop',
    badgeText: 'Next Flagship Masterclass • In-Demand • Free Registration',
    status: 'Open',
    date: 'Saturday, Nov 15, 2026',
    time: '9:00 AM – 1:00 PM (+05:30 SLST)',
    venue: 'UWU Computer Lab 02 & MS Teams Hybrid',
    isHybrid: true,
    capacity: 120,
    bookedSeats: 85,
    isFlagship: true,
    registrationCutoff: 'Thu, Nov 13, 2026 (Strict closing at 11:59 PM)',
    bannerImage: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80',
    shortDescription:
      'Step into the forefront of generative AI engineering. Learn how to securely provision Azure OpenAI resources, implement custom Retrieval-Augmented Generation (RAG) models, and orchestrate low-code autonomous agents using Microsoft Copilot Studio.',
    fullDescription:
      'Generative AI has shifted from standalone chat prompts to deeply integrated enterprise agents. In this immersive 4-hour workshop organized by MS Club UWU, you will configure multi-model setups using Azure OpenAI Service (GPT-4o & text-embedding-3), anchor company data via Azure AI Search, and orchestrate complex business flows inside Microsoft Copilot Studio.',
    instructors: [
      {
        name: 'Kasun Perera',
        role: 'Cloud Solutions Architect & Microsoft Learn Student Ambassador Gold',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
        handle: '@kasunp-azure',
        bio: '5+ years engineering high-throughput Azure architectures for international cloud partners and leading student cloud transformation initiatives in Sri Lanka.',
      },
      {
        name: 'Senuri Fernando',
        role: 'Microsoft Most Valuable Professional (AI) & AI Researcher @ UWU Alumna',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
        handle: '@senuri-ai',
        bio: 'Author of applied NLP papers on Sinhala & Tamil text processing. Specialized in autonomous agent orchestration and semantic indexing architectures.',
      },
    ],
    agenda: [
      {
        time: '09:00 AM',
        duration: '60 Min',
        title: 'Foundations: Azure OpenAI & Model Architectures',
        description: 'Setting up Azure AI Studio, model endpoints, understanding tokens, rate limiting, and architecting zero-shot vs few-shot system prompts for enterprise reliability.',
        tags: ['GPT-4o', 'Azure AI Foundry'],
      },
      {
        time: '10:15 AM',
        duration: '75 Min',
        title: 'Hands-On: RAG Pipeline with Semantic Kernel',
        description: 'Step-by-step lab: ingest UWU academic PDFs, generate vector embeddings, configure Azure AI Search vector hybrid index, and orchestrate search-to-generation chains.',
        tags: ['text-embedding-3', 'Azure Vector Index', 'Python Lab'],
      },
      {
        time: '11:30 AM',
        duration: '60 Min',
        title: 'Building Autonomous Agents in Copilot Studio',
        description: 'Low-code meets pro-code: configure dynamic generative answers, trigger custom Power Automate webhooks, and integrate conversational telemetry into your Copilot.',
        tags: ['Copilot Studio', 'Connectors'],
      },
      {
        time: '12:30 PM',
        duration: '30 Min',
        title: 'Production Deployment & Live Q&A Clinic',
        description: 'Deploying standalone web widgets, Teams bots, passing certificate verification assessments, and open troubleshooting with Microsoft MVPs.',
        tags: ['Q&A', 'Certification Guidance'],
      },
    ],
    hardwareRequirements: [
      'Personal Laptop (Windows, macOS, or Linux)',
      'Modern Chromium browser (Edge / Chrome)',
      'Free GitHub Personal Account',
    ],
    entryRequirements: [
      'Valid UWU Student ID card at door',
      'Basic programming familiarity (Python/JS or C#)',
      'No Microsoft Azure subscription required (Sandbox provided)',
    ],
    perks: [
      {
        title: '$100 Azure Sandbox Pass',
        desc: 'Complimentary 30-day student sandbox tenant access with active OpenAI quotas for all exercises.',
        icon: 'Cloud',
      },
      {
        title: 'MS Learn Certificate',
        desc: 'Digital verified certificate signed by MS Club UWU & Student Ambassadors to boost your LinkedIn.',
        icon: 'Award',
      },
      {
        title: 'Lab Code Starter Repos',
        desc: 'Production-ready boilerplate repository with DevContainers, Semantic Kernel configurations, and scripts.',
        icon: 'Code',
      },
    ],
  },
  {
    id: 'evt-02',
    slug: 'devops-with-github-actions-azure-pipelines',
    title: 'DevOps with GitHub Actions & Azure Pipelines',
    category: 'Workshop',
    badgeText: 'Filling Fast',
    status: 'Filling Fast',
    date: 'Saturday, Nov 22, 2026',
    time: '2:00 PM – 5:30 PM (+05:30 SLST)',
    venue: 'Software Lab 01 / Hybrid',
    isHybrid: true,
    capacity: 100,
    bookedSeats: 82,
    shortDescription:
      'Automate continuous deployment workflows, manage cloud infrastructure as code with Bicep/Terraform, and build secure CI/CD pipelines.',
    fullDescription:
      'Master modern DevOps practices using GitHub Actions and Azure DevOps Pipelines. Learn how to trigger automated tests, linting, Docker builds, and zero-downtime releases to Azure App Service and Azure Container Apps.',
    bannerImage: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=1200&q=80',
    instructors: [
      {
        name: 'Rashmi De Alwis',
        role: 'Cloud Architecture Lead @ MS Club UWU',
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
      },
    ],
    agenda: [
      {
        time: '02:00 PM',
        duration: '45 Min',
        title: 'CI/CD Principles & GitHub Actions Architecture',
        description: 'Triggers, matrix builds, environment secrets, and self-hosted runners.',
      },
      {
        time: '03:00 PM',
        duration: '60 Min',
        title: 'Deploying Containers with Azure CLI & Pipelines',
        description: 'Hands-on containerization and deployment to Azure Container Apps.',
      },
    ],
  },
  {
    id: 'evt-03',
    slug: 'roadmap-to-microsoft-imagine-cup-tech-careers',
    title: 'Roadmap to Microsoft Imagine Cup & Tech Careers',
    category: 'Tech Talk & Panel',
    badgeText: 'Open',
    status: 'Open',
    date: 'Thursday, Dec 04, 2026',
    time: '4:30 PM – 7:00 PM (+05:30 SLST)',
    venue: 'Faculty Auditorium + Passara Rd',
    isHybrid: true,
    capacity: 250,
    bookedSeats: 160,
    shortDescription:
      'Join former Imagine Cup global finalists and senior Microsoft software engineers for tactical advice on team building, product validation, and pitching.',
    fullDescription:
      'Learn how UWU undergraduates reached the Microsoft Imagine Cup World Stage. Gain practical guidance on identifying socio-economic problems, building technical MVPs on Azure, and navigating international student competitions.',
    bannerImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
    instructors: [
      {
        name: 'Kavindu Jayasuriya',
        role: 'MS Club President & Imagine Cup National Finalist',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      },
    ],
    agenda: [
      {
        time: '04:30 PM',
        duration: '40 Min',
        title: 'The Anatomy of a Winning Imagine Cup Proposal',
        description: 'How to combine AI, sustainability, and commercial viability.',
      },
      {
        time: '05:30 PM',
        duration: '60 Min',
        title: 'Fireside Chat: From Campus Project to VC Pitch',
        description: 'Questions and direct feedback on your early-stage concepts.',
      },
    ],
  },
  {
    id: 'evt-04',
    slug: 'full-stack-web-dotnet-9-react-19',
    title: 'Full-Stack Web with .NET 9 & React 19',
    category: 'Bootcamp Series',
    badgeText: '3-Day Sprint',
    status: 'Open',
    date: 'Dec 12–14, 2026',
    time: '6:00 PM – 8:30 PM Daily',
    venue: 'Virtual Live Sessions • Discord',
    isHybrid: true,
    capacity: 150,
    bookedSeats: 98,
    shortDescription:
      'Deep dive into modern clean architecture, EF Core, signalR real-time sockets, and React 19 server components.',
    fullDescription:
      'A comprehensive 3-day weekend sprint building enterprise microservices architecture with ASP.NET Core Minimal APIs, Entity Framework Core, JWT authentication, and high-performance React frontend.',
    bannerImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    instructors: [
      {
        name: 'Chathura Bandara',
        role: 'Web & Mobile Lead @ MS Club UWU',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
      },
    ],
    agenda: [],
  },
  {
    id: 'evt-05',
    slug: 'azure-ai-fundamentals-ai900-prep',
    title: 'Azure AI Fundamentals (AI-900) Fast-Track Prep',
    category: 'Certification Jam',
    badgeText: 'Free Exam Vouchers',
    status: 'Open',
    date: 'Saturday, Dec 20, 2026',
    time: '9:00 AM – 3:00 PM',
    venue: 'Online MS Teams',
    isHybrid: true,
    capacity: 200,
    bookedSeats: 142,
    shortDescription:
      'Official syllabus review, practice tests, and voucher eligibility breakdown for passing the Microsoft AI-900 certification exam.',
    fullDescription:
      'Master the core concepts of artificial intelligence and Microsoft Azure AI services. Includes test cram sessions, mock assessments, and direct access to free student certification exam vouchers.',
    bannerImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    instructors: [],
    agenda: [],
  },
  {
    id: 'evt-06',
    slug: 'uwu-appathon-2027',
    title: 'UWU Appathon 2027: Mobile & AI Sprint',
    category: 'Competitions',
    badgeText: 'Opens Soon • LKR 150K+ Prize Pool',
    status: 'Upcoming',
    date: 'Jan 24–25, 2027',
    time: '24-Hour Non-stop Sprint',
    venue: 'Central Library Hall, UWU Main Campus',
    isHybrid: false,
    capacity: 100,
    bookedSeats: 45,
    shortDescription:
      'Our flagship annual student hackathon: build intelligent mobile solutions using .NET MAUI, Flutter, and Azure AI APIs.',
    fullDescription:
      'Compete with fellow university squads in a high-octane 24-hour sprint to prototype solutions addressing tea plantation supply chains, eco-tourism, and health telemetry in Sri Lanka.',
    bannerImage: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1200&q=80',
    instructors: [],
    agenda: [],
  },
];

export const PAST_EVENTS = [
  {
    title: 'Azure Cloud Week 2025',
    date: 'Completed • Oct 2025',
    attendees: '250+ Attendees',
    description: 'Five consecutive evenings covering cloud architecture, serverless Azure Functions, Cosmos DB, and Terraform automated provisioning.',
    linkType: 'Watch Stream (3.5 hrs)',
    slideLink: 'Slide Decks',
  },
  {
    title: 'GitHub Universe Watch Party & Workshop',
    date: 'Completed • Sep 2025',
    attendees: '180+ Attendees',
    description: 'Live stream screening of keynotes, followed by student coding breakdown of GitHub Copilot Workspace, Models, and Dev Containers.',
    linkType: 'GitHub Repo',
    slideLink: 'Photos',
  },
  {
    title: 'Git & Open Source Starter Camp',
    date: 'Completed • Aug 2025',
    attendees: '310+ Attendees',
    description: 'Hands-on primer for undergraduates: branching tactics, merge resolution, opening pull requests, and making first Hacktoberfest contributions.',
    linkType: 'Watch Stream',
    slideLink: 'Cheat Sheet PDF',
  },
];
