import Image from 'next/image';

// Add your actual screenshots to public/images.
const screenshots = [
  {
    src: '/images/agentic-ai-architecture.png',
    alt: 'Agentic AI multi-agent orchestration architecture',
  },
  /*
  {
    src: '/images/agentic-ai-mcp.png',
    alt: 'MCP endpoints and specialized AI agents',
  },
  {
    src: '/images/agentic-ai-document-management.png',
    alt: 'Azure document management and AI search integration',
  },*/
];

export default function Page() {
  return (
    <>
      <div className='space-y-3 py-3'>
        {/* Project Introduction */}
        <section className='rounded-lg border border-amber-200 bg-amber-50 p-4'>
          <h2 className='mb-2 text-lg font-semibold text-amber-800'>
            .NET Agentic AI Platform – Multi-Agent Orchestration with Model
            Context Protocol (MCP)
          </h2>

          <p className='leading-relaxed text-slate-700'>
            This project demonstrates an enterprise-oriented, cloud-native
            Agentic AI platform built using .NET, C#, and Microsoft Agent
            Framework. The solution implements a centralized AI orchestrator
            that coordinates multiple specialized AI agents through independent
            Model Context Protocol (MCP) endpoints. The platform provides
            intelligent Azure cost management, Azure Kubernetes Service
            troubleshooting, and document management capabilities. Azure Storage
            Accounts, Azure Data Lake Storage Gen2, and Azure AI Search provide
            scalable document storage, indexing, metadata management, and
            intelligent retrieval. The architecture demonstrates how autonomous
            specialized agents can collaborate through a centralized
            orchestration layer to solve complex enterprise cloud operations and
            document intelligence scenarios.
          </p>
        </section>

        {/* Project Links */}
        <div className='flex flex-wrap gap-4'>
          <a
            href='mailto:varindergupta.cloud@yahoo.com?subject=Agentic%20AI%20Platform%20Demo%20Request'
            className='inline-flex items-center rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700'
          >
            Request a Demo
          </a>

          <a
            href='https://github.com/repository4poc/all-in-all/tree/main/ai_agents'
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex items-center rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-900 transition hover:bg-gray-50'
          >
            View on GitHub
          </a>
        </div>

        {/* Architecture Screenshots */}
        {screenshots.map((screenshot) => (
          <Image
            key={screenshot.src}
            src={screenshot.src}
            alt={screenshot.alt}
            width={1400}
            height={850}
            className='h-auto w-full rounded-lg'
          />
        ))}

        <h3 className='text-lg font-semibold text-slate-800'>
          Multi-Agent Architecture and Orchestration
        </h3>

        <section className='rounded-lg border border-amber-200 bg-amber-50 p-4'>
          <h3 className='mb-2 text-lg font-semibold text-amber-800'>
            Centralized AI Orchestrator – Microsoft Agent Framework
          </h3>

          <p className='leading-relaxed text-slate-700'>
            The central .NET AI orchestrator acts as the coordination layer for
            the multi-agent ecosystem. Built using Microsoft Agent Framework, it
            interprets incoming natural language requests, identifies the
            required capabilities, and coordinates execution through the
            appropriate specialized agents. The orchestrator manages agent
            interactions, delegates tasks, coordinates MCP tool invocations, and
            combines agent responses into a unified result. This architecture
            supports extensible agent registration and separation of
            responsibilities.
          </p>
        </section>

        <section className='rounded-lg border border-amber-200 bg-amber-50 p-4'>
          <h3 className='mb-2 text-lg font-semibold text-amber-800'>
            Cost Management Agent – Azure Cost Intelligence
          </h3>

          <p className='leading-relaxed text-slate-700'>
            The Cost Management Agent provides AI-assisted analysis of Azure
            cloud expenditure and resource utilization. It helps identify cost
            trends, analyze spending patterns, investigate potentially
            unnecessary resource consumption, and generate optimization
            recommendations. Through its MCP endpoint, the agent exposes
            specialized capabilities to the orchestrator, enabling natural
            language interactions for Azure cost management and cloud financial
            operations.
          </p>
        </section>

        <section className='rounded-lg border border-amber-200 bg-amber-50 p-4'>
          <h3 className='mb-2 text-lg font-semibold text-amber-800'>
            AKS Debugger Agent – Kubernetes Troubleshooting
          </h3>

          <p className='leading-relaxed text-slate-700'>
            The AKS Debugger Agent focuses on Azure Kubernetes Service
            diagnostics and operational troubleshooting. It supports
            investigation of cluster health, Kubernetes workloads, pod
            conditions, deployment issues, service availability, and application
            connectivity. Its MCP endpoint exposes Kubernetes troubleshooting
            capabilities to the central orchestrator, allowing users to
            investigate infrastructure and application issues using natural
            language requests.
          </p>
        </section>

        <section className='rounded-lg border border-amber-200 bg-amber-50 p-4'>
          <h3 className='mb-2 text-lg font-semibold text-amber-800'>
            Document Manager Agent – Intelligent Document Management
          </h3>

          <p className='leading-relaxed text-slate-700'>
            The Document Manager Agent provides intelligent document management
            and retrieval capabilities. It integrates with Azure Storage
            Accounts and Azure Data Lake Storage Gen2 for scalable document
            storage and data organization. Document metadata can be extracted
            and maintained to support structured document management. Azure AI
            Search provides indexing, full-text search, and semantic retrieval
            capabilities. The agent exposes document-related operations through
            its MCP endpoint, enabling the orchestrator to coordinate document
            ingestion, discovery, metadata lookup, and information retrieval.
            These capabilities can also support retrieval- augmented generation
            (RAG) workflows.
          </p>
        </section>

        <section className='rounded-lg border border-amber-200 bg-amber-50 p-4'>
          <h3 className='mb-2 text-lg font-semibold text-amber-800'>
            Model Context Protocol – Multiple MCP Endpoints
          </h3>

          <p className='leading-relaxed text-slate-700'>
            Model Context Protocol provides a standardized integration layer
            between the orchestrator and specialized agent capabilities.
            Multiple MCP endpoints expose independent tools and operations for
            cost management, AKS diagnostics, and document management. This
            separation allows individual agent capabilities to evolve
            independently while remaining accessible through a consistent
            integration contract. The architecture supports extensibility by
            allowing additional MCP-enabled agents and enterprise integrations
            to be introduced as new requirements emerge.
          </p>
        </section>

        <section className='rounded-lg border border-amber-200 bg-amber-50 p-4'>
          <h3 className='mb-2 text-lg font-semibold text-amber-800'>
            Azure Storage Accounts and Data Lake Integration
          </h3>

          <p className='leading-relaxed text-slate-700'>
            Azure Storage Accounts and Azure Data Lake Storage Gen2 provide the
            persistent storage foundation for document and enterprise data
            workloads. The Document Manager Agent uses these services to
            organize and retrieve stored documents and associated metadata. The
            integration supports scalable data storage, structured organization,
            and separation between document persistence and search capabilities.
          </p>
        </section>

        <section className='rounded-lg border border-amber-200 bg-amber-50 p-4'>
          <h3 className='mb-2 text-lg font-semibold text-amber-800'>
            Azure AI Search – Intelligent Search and Retrieval
          </h3>

          <p className='leading-relaxed text-slate-700'>
            Azure AI Search provides the search infrastructure for document
            discovery and intelligent retrieval. Indexed document content and
            metadata can be used to support full-text search, semantic search,
            and retrieval-augmented generation workflows. This enables agents to
            retrieve relevant enterprise information and provide context-aware
            responses.
          </p>
        </section>

        <section className='rounded-lg border border-amber-200 bg-amber-50 p-4'>
          <h3 className='mb-2 text-lg font-semibold text-amber-800'>
            Cloud-Native Deployment on Azure Kubernetes Service
          </h3>

          <p className='leading-relaxed text-slate-700'>
            Azure Kubernetes Service provides a scalable container orchestration
            platform for deploying the .NET-based AI services and MCP endpoints.
            Containerized services can be independently deployed, scaled,
            monitored, and maintained. Kubernetes provides workload
            orchestration, service discovery, resource management, and
            operational consistency across environments.
          </p>
        </section>

        <section className='rounded-lg border border-amber-200 bg-amber-50 p-4'>
          <h3 className='mb-2 text-lg font-semibold text-amber-800'>
            Enterprise AI Architecture and Extensibility
          </h3>

          <p className='leading-relaxed text-slate-700'>
            The platform demonstrates a modular multi-agent architecture in
            which specialized agents expose their capabilities through MCP
            endpoints and collaborate through a centralized orchestrator. The
            separation of orchestration, agent logic, MCP integration, and Azure
            data services improves maintainability and provides a foundation for
            introducing additional enterprise AI capabilities.
          </p>
        </section>

        {/* Technology Stack */}
        <section className='rounded-lg border border-amber-200 bg-amber-50 p-4'>
          <h3 className='mb-2 text-lg font-semibold text-amber-800'>
            Technology Stack
          </h3>

          <p className='leading-relaxed text-slate-700'>
            .NET, C#, Microsoft Agent Framework, Agentic AI, Multi-Agent
            Orchestration, Model Context Protocol (MCP), MCP Servers, MCP
            Endpoints, Azure, Azure Kubernetes Service (AKS), Azure Storage
            Accounts, Azure Data Lake Storage Gen2, Azure AI Search,
            Retrieval-Augmented Generation (RAG), Document Management, Metadata
            Management, REST APIs, Docker, Kubernetes, Cloud-Native
            Architecture.
          </p>
        </section>
      </div>
    </>
  );
}
