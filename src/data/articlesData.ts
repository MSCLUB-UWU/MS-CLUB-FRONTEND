import { ArticleItem } from '../types';

export const ARTICLES_DATA: ArticleItem[] = [
  {
    id: 'art-01',
    slug: 'building-production-rag-pipelines-azure-ai-search',
    title: 'Building Production RAG Pipelines with Azure AI Search and Semantic Kernel',
    excerpt:
      'Examine production-grade chunking strategies, hierarchical hybrid search vector indexes, and deterministic reranking workflows. Learn how our campus project scaled retrieval augmentation across 250,000 engineering research PDFs with sub-second latencies.',
    content: `
## Enterprise RAG Architecture Overview

Retrieval-Augmented Generation (RAG) is transforming how modern university systems and enterprise platforms query unstructured corpora. Within the Azure cloud ecosystem, combining **Azure AI Search** (formerly Cognitive Search) with **Semantic Kernel** gives engineers high-performance hybrid vector retrieval with strict role-based access control.

### 1. Document Ingestion & Smart Chunking

Naïve fixed-character chunking frequently severs semantic context. For academic and technical PDFs, we implement semantic document splitting based on markdown headers and sentence boundaries:

\`\`\`python
from semantic_kernel.text import text_chunker

# Chunk by markdown headers then tokens
chunks = text_chunker.split_markdown_paragraph(
    text=document_text,
    max_tokens=512,
    overlap_tokens=64
)
\`\`\`

### 2. Hybrid Retrieval with Reciprocal Rank Fusion (RRF)

Azure AI Search performs full-text BM25 search alongside cosine vector similarity over \`text-embedding-3-large\` vectors. The Reciprocal Rank Fusion algorithm dynamically merges these rankings:

$$RRF(d) = \\sum_{m \\in M} \\frac{1}{k + r_m(d)}$$

where $k = 60$ ensures stable normalization across divergent score distributions.

### 3. Orchestration with Semantic Kernel

With Semantic Kernel in C# or Python, we define deterministic filters and prompt templates that enforce source grounding and eliminate hallucinations:

\`\`\`csharp
var kernel = Kernel.CreateBuilder()
    .AddAzureOpenAIChatCompletion("gpt-4o", endpoint, apiKey)
    .Build();

var searchPlugin = new AzureAISearchPlugin(searchClient);
kernel.Plugins.AddFromObject(searchPlugin);
\`\`\`

### Key Benchmarks
- Vector Ingestion Throughput: **4.2k docs/sec**
- Average P95 Query Latency: **340 ms**
- Hallucination Rate: **< 0.4%** across 10,000 test probes.
    `,
    category: 'AI & Cloud',
    readTime: '8 min read',
    publishedAt: 'Oct 28, 2026',
    isFeatured: true,
    author: {
      name: 'Kasun Perera',
      role: 'Cloud Solution Architect & MLSA Gold',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    },
    coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
    tags: ['Azure OpenAI', 'Semantic Kernel', 'Vector DB', 'RAG'],
    viewsCount: 14200,
    sharesCount: 342,
    externalUrl: 'https://medium.com/@msclubuwu/building-production-rag-pipelines-with-azure-ai-search-and-semantic-kernel-a64f89d312e1',
    platform: 'Medium',
  },
  {
    id: 'art-02',
    slug: 'from-uwu-to-imagine-cup-world-finals',
    title: 'From UWU to Microsoft Imagine Cup World Finals: Lessons from the Finalists',
    excerpt:
      'Direct insights from team Agrisense on pitching to global VCs, building Azure IoT failover pipelines under stress, and turning a classroom project into a venture.',
    content: `
Every year, thousands of students globally pitch solutions at the Microsoft Imagine Cup. In this comprehensive retrospective, the creators of AgriSense break down how they formulated their pitch, validated their smart sensor array in Badulla tea estates, and defended their architecture before Microsoft senior executives in Seattle.

### Lesson 1: Build for Real Domain Pain
Rather than chasing vanity AI models, the team spent weeks talking to local tea smallholders experiencing severe leaf blight. Ground truth customer discovery proved decisive during jury evaluations.

### Lesson 2: Resilient Cloud Architecture
When operating in remote hill country areas with erratic cellular connectivity, local offline buffering on Azure IoT Edge devices ensured zero sensor telemetry loss.
    `,
    category: 'Competitions',
    readTime: '6 min read',
    publishedAt: 'Nov 04, 2026',
    author: {
      name: 'Kavindu Bandara',
      role: 'Lead Architect & Imagine Cup Finalist',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    },
    coverImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
    tags: ['Imagine Cup', 'Azure IoT', 'Startups', 'Student Success'],
    viewsCount: 8400,
    sharesCount: 520,
    externalUrl: 'https://medium.com/@msclubuwu/from-uwu-to-microsoft-imagine-cup-world-finals-lessons-from-the-finalists-c419b8df72a1',
    platform: 'Medium',
  },
  {
    id: 'art-03',
    slug: 'getting-started-dotnet-9-native-aot',
    title: 'Getting Started with .NET 9 Native AOT and Microservices',
    excerpt:
      'Cut cold-start container latency by 85% and slash memory footprints. A practical benchmark comparing C# JIT against Native AOT running on Azure Container Apps.',
    content: `
With the release of .NET 9, ahead-of-time (AOT) compilation produces standalone native machine binaries without needing the .NET runtime installed. For microservices running on Azure Container Apps, this drops startup times down to under 15 milliseconds.

### Benchmark Highlights:
- **JIT Container Image Size**: 210 MB
- **Native AOT Image Size**: 34 MB
- **Cold Boot Time**: 12 ms vs 420 ms
- **Base Memory Footprint**: 18 MB vs 95 MB
    `,
    category: 'Software Engineering',
    readTime: '5 min read',
    publishedAt: 'Nov 02, 2026',
    author: {
      name: 'Senuri Fernando',
      role: 'Tech Lead @ MS Club UWU',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    },
    coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    tags: ['.NET 9', 'Native AOT', 'Microservices', 'C#'],
    viewsCount: 6100,
    sharesCount: 195,
    externalUrl: 'https://medium.com/@msclubuwu/getting-started-with-net-9-native-aot-and-microservices-721db59fa12e',
    platform: 'Medium',
  },
  {
    id: 'art-04',
    slug: 'deploying-serverless-architectures-azure-container-apps',
    title: 'Deploying Serverless Architectures with Azure Container Apps and Dapr',
    excerpt:
      'Scale to zero gracefully without complex K8s control planes. How KEDA event triggers and Dapr integration unlock modern event-driven backends.',
    content: `
Azure Container Apps (ACA) provides serverless microservices powered by Kubernetes without requiring teams to manage clusters, ingresses, or complex helm charts. By leveraging the Distributed Application Runtime (Dapr), developers gain instant pub/sub messaging, distributed tracing, and secret stores.
    `,
    category: 'Cloud Computing',
    readTime: '7 min read',
    publishedAt: 'Oct 29, 2026',
    author: {
      name: 'Rashmi De Alwis',
      role: 'Cloud Architect & Azure Dev Lead',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
    },
    coverImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
    tags: ['Azure Container Apps', 'Dapr', 'Kubernetes', 'Serverless'],
    viewsCount: 5300,
    sharesCount: 142,
    externalUrl: 'https://medium.com/@msclubuwu/deploying-serverless-architectures-with-azure-container-apps-and-dapr-b54a108e9f42',
    platform: 'Medium',
  },
  {
    id: 'art-05',
    slug: 'demystifying-copilot-studio-autonomous-agents',
    title: 'Demystifying Copilot Studio: Crafting Multi-Turn Autonomous Agents',
    excerpt:
      'Move beyond basic prompt engineering. Authoring multi-step dynamic planning triggers, variable persistence, and safe API connectors in enterprise environments.',
    content: `
Microsoft Copilot Studio allows developers to build sophisticated conversational agents that reason over live data sources, trigger external business logic, and maintain context across complex workflows.
    `,
    category: 'AI & Cloud',
    readTime: '9 min read',
    publishedAt: 'Oct 24, 2026',
    author: {
      name: 'Dr. Asela Perera',
      role: 'Senior Lecturer & Faculty Advisor',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80',
    },
    coverImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80',
    tags: ['Copilot Studio', 'Generative AI', 'Power Platform'],
    viewsCount: 7800,
    sharesCount: 310,
    externalUrl: 'https://medium.com/@msclubuwu/demystifying-copilot-studio-crafting-multi-turn-autonomous-agents-f182c4da901b',
    platform: 'Medium',
  },
  {
    id: 'art-06',
    slug: 'open-source-contributions-101-github',
    title: 'Open Source Contributions 101: Navigating GitHub for University Undergrads',
    excerpt:
      'Demystifying your first pull request. How to search for "good-first-issue" tags across Microsoft repos, write clean commit messages, and build your portfolio.',
    content: `
Contributing to open source while at university is one of the highest leverage activities an aspiring engineer can undertake. This step-by-step roadmap guides you through fork-branch workflows, automated CI testing, and interacting politely with maintainers.
    `,
    category: 'Open Source',
    readTime: '4 min read',
    publishedAt: 'Oct 18, 2026',
    author: {
      name: 'Dimuthu Wickramasinghe',
      role: 'OSS Lead & Fiscal Director',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
    },
    coverImage: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?auto=format&fit=crop&w=1200&q=80',
    tags: ['GitHub', 'Open Source', 'Git', 'Career'],
    viewsCount: 4900,
    sharesCount: 160,
    externalUrl: 'https://medium.com/@msclubuwu/open-source-contributions-101-navigating-github-for-university-undergrads-e8932bf412a0',
    platform: 'Medium',
  },
  {
    id: 'art-07',
    slug: 'how-to-secure-international-tech-internship',
    title: 'How to Secure an International Tech Internship from Badulla',
    excerpt:
      'Geographic boundaries are fading. Step-by-step guidance on algorithmic interview preparation, cold emailing strategies, and showcasing production projects.',
    content: `
Studying at Uva Wellassa University in Badulla does not mean you are confined to local opportunities. Thanks to remote engineering culture and international student communities like Microsoft Learn Student Ambassadors, UWU undergraduates are securing remote contracts and global internships.
    `,
    category: 'Career Development',
    readTime: '6 min read',
    publishedAt: 'Oct 11, 2026',
    author: {
      name: 'Tharushi Jayawardena',
      role: 'Secretary & MLSA Alpha Lead',
      avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80',
    },
    coverImage: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    tags: ['Internships', 'Career', 'Remote Work', 'Interview Prep'],
    viewsCount: 9200,
    sharesCount: 480,
    externalUrl: 'https://medium.com/@msclubuwu/how-to-secure-an-international-tech-internship-from-badulla-91823abfd71c',
    platform: 'Medium',
  },
];
