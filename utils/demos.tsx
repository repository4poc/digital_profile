export type Demo = {
  id: number;
  title: string;
  description: string;
  href: string;
  techstack?: string;
};

export const demos = [
  {
    id: 1,
    title: 'Azure Landing Zone – Multi-Region Hub-and-Spoke Architecture',
    description:
      'A production-ready Azure Landing Zone implemented using Terraform, providing a secure, scalable, and governed cloud foundation across multiple Azure regions. It follows a hub-and-spoke network architecture with centralized connectivity, security, and network management. The solution incorporates Azure Firewall, Azure Bastion, VPN Gateway/ExpressRoute, VNet Peering, Network Security Groups, Azure Policy, and centralized monitoring to support enterprise-scale cloud deployments.',
    techstack:
      'Microsoft Azure, Terraform, Azure Virtual Networks, Hub-and-Spoke Networking, VNet Peering, Azure Firewall, Azure Bastion, VPN Gateway, ExpressRoute, Network Security Groups, Azure Policy, Azure Resource Manager, Azure Container Registry (ACR), Azure Kubernetes Service (AKS), Log Analytics, Azure DevOps',
    href: '/demos/landingzone',
  },
  {
    id: 2,
    title: 'AI-Powered Azure FinOps & Cloud Cost Optimization Agent',
    description:
      'An intelligent agentic AI application built with Python and LangChain, integrated with Microsoft Azure Cost Management. It enables users to interact with Azure cost and consumption data through natural language queries, analyze cloud spending trends, identify cost-saving opportunities, and receive actionable optimization recommendations. The application also generates detailed cost analysis and FinOps reports, helping organizations improve cloud cost visibility, optimize resource utilization, and drive continuous cost efficiency.',
    techstack:
      'Python, LangChain, Microsoft Azure, Azure IAM, Azure Cost Management, Retrieval-Augmented Generation (RAG), Generative AI, LLMs, AI Agents, Cloud FinOps, Cost Optimization, Automated Reporting',
    href: 'https://huggingface.co/spaces/varinder2284/finops_agent',
  },
  {
    id: 3,
    title: 'AI Multi-Agent Research, Development & Code Review Platform',
    description:
      'A Python-based multi-agent AI application built using the CrewAI framework and Model Context Protocol (MCP). It orchestrates specialized AI agents to perform deep research, generate and execute code, and conduct automated code reviews. The platform enables collaborative agent workflows, combining research, reasoning, coding, and quality assurance into an intelligent end-to-end automation system.',
    techstack:
      'Python, CrewAI, Multi-Agent Systems, Model Context Protocol (MCP), Generative AI, LLMs, AI Agents, Deep Research, Automated Code Generation, Code Review, Agentic Workflows, RAG',
    href: 'https://huggingface.co/spaces/varinder2284/crewai_app',
  },
  {
    id: 4,
    title: 'E-commerce Application',
    description:
      'A full-stack e-commerce application featuring product browsing, shopping cart functionality, and integrated payment processing. Built with a modern web technology stack, it provides a responsive shopping experience with secure authentication, product management, and streamlined checkout.',
    techstack:
      'Next.js, React, TypeScript, Node.js, Prisma, Supabase, PostgreSQL, Tailwind CSS, shadcn/ui, Clerk, Zod, Faker.js, Vercel',
    href: '/demos/ecommerce',
  },
  {
    id: 5,
    title:
      'End-to-End CI/CD & GitOps Deployment on Azure Kubernetes Service (AKS)',
    description:
      'An end-to-end cloud-native CI/CD and GitOps implementation on Azure Kubernetes Service (AKS), automating application build, testing, containerization, and deployment. The solution uses Azure DevOps/GitHub Actions pipelines to build and publish Docker images to Azure Container Registry (ACR), while Helm charts provide reusable and configurable Kubernetes deployments across multiple environments. GitOps practices enable declarative deployment management, automated synchronization, version-controlled configuration, and continuous delivery to AKS using Argo CD. NGINX Ingress Controller manages external HTTP/HTTPS traffic, ingress routing, host-based and path-based routing, and application access within the Kubernetes cluster. The platform incorporates Kubernetes best practices, deployment validation, rollback strategies, TLS termination, and environment-specific configurations to deliver reliable, repeatable, secure, and scalable application deployments.',
    techstack:
      'Microsoft Azure, Azure Kubernetes Service (AKS), Azure DevOps, GitHub Actions, CI/CD, GitOps, Argo CD, Helm Charts, Kubernetes, Docker, Azure Container Registry (ACR), NGINX Ingress Controller, Kubernetes Ingress, HTTP/HTTPS Routing, TLS Termination, YAML, Infrastructure as Code, Automated Deployment, Continuous Delivery',
    href: '/demos/aks-gitops',
  },
  {
    id: 6,
    title:
      '.NET Agentic AI Platform – Multi-Agent Orchestration with MCP on Azure',
    description:
      'A cloud-native Agentic AI platform built with .NET and Microsoft Agent Framework, featuring a centralized AI orchestrator that coordinates multiple specialized agents through Model Context Protocol (MCP) endpoints. The platform includes a Cost Management Agent for Azure cost analysis and optimization, an AKS Debugger Agent for Kubernetes troubleshooting and diagnostics, and a Document Manager Agent for intelligent document ingestion, management, and retrieval. The solution integrates Azure Storage Accounts, Azure Data Lake Storage Gen2, and Azure AI Search to provide scalable document storage, metadata management, indexing, and retrieval-augmented generation (RAG) capabilities. The orchestrator interprets user requests, determines the appropriate agent, coordinates agent execution, and aggregates responses into actionable results. Multiple MCP endpoints expose agent capabilities through standardized tool interfaces, enabling extensibility and interoperability. Built using .NET, Microsoft Agent Framework, MCP, Azure services, and AKS, the platform demonstrates enterprise-ready multi-agent architecture, intelligent automation, cloud resource management, and scalable AI-powered workflows.',
    techstack:
      '.NET, C#, Microsoft Agent Framework, Agentic AI, Multi-Agent Orchestration, Model Context Protocol (MCP), MCP Servers, MCP Endpoints, Azure Kubernetes Service (AKS), Azure Storage Accounts, Azure Data Lake Storage Gen2, Azure AI Search, RAG, Document Intelligence, Metadata Management, Azure, REST APIs, Docker, Kubernetes, Cloud-Native Architecture',
    href: '/demos/agentic_ai',
  },
];
