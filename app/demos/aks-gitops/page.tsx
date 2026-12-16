import Image from 'next/image';

// Replace these imports with your actual project screenshots.
import Deployment from '@/public/images/aks-cicd-pipeline.png';
import Deployment1 from '@/public/images/aks-cicd-pipeline1.png';
import Deployment2 from '@/public/images/aks-cicd-pipeline2.png';

export default function Page() {
  return (
    <>
      <div className='space-y-3 py-3'>
        <section className='rounded-lg border border-amber-200 bg-amber-50 p-4'>
          <h2 className='mb-2 text-lg font-semibold text-amber-800'>
            End-to-End CI/CD & GitOps Deployment on Azure Kubernetes Service
            (AKS)
          </h2>
          <p className='leading-relaxed text-slate-700'>
            This project demonstrates an end-to-end cloud-native CI/CD and
            GitOps implementation on Azure Kubernetes Service (AKS). It
            automates application build, testing, Docker image creation,
            container registry integration, and Kubernetes deployments. Azure
            DevOps pipelines automate the CI process, while Helm charts provide
            reusable and configurable Kubernetes deployments. Argo CD implements
            GitOps-based continuous delivery, ensuring application deployments
            remain synchronized with the desired state defined in Git
            repositories.
          </p>
        </section>

        <div className='flex flex-wrap gap-4'>
          <a
            href='mailto:varindergupta.cloud@yahoo.com?subject=AKS%20GitOps%20Demo%20Request'
            className='inline-flex items-center rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700'
          >
            Request a Demo
          </a>

          <a
            href='https://github.com/repository4poc/devops-aks-helm-gitops'
            target='_blank'
            rel='noopener noreferrer'
            className='inline-flex items-center rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-900 transition hover:bg-gray-50'
          >
            View on GitHub
          </a>
        </div>

        <Image
          src={Deployment}
          alt='Azure DevOps CI/CD Pipeline for AKS'
          className='h-auto w-full rounded-lg'
          priority
        />
        <Image
          src={Deployment1}
          alt='Azure DevOps CI/CD Pipeline for AKS'
          className='h-auto w-full rounded-lg'
          priority
        />
        <Image
          src={Deployment2}
          alt='Azure DevOps CI/CD Pipeline for AKS'
          className='h-auto w-full rounded-lg'
          priority
        />

        <h3 className='text-lg font-semibold text-slate-800'>
          GitOps Deployment with Argo CD
        </h3>

        <section className='rounded-lg border border-amber-200 bg-amber-50 p-4'>
          <h3 className='mb-2 text-lg font-semibold text-amber-800'>
            Automated CI/CD Pipeline
          </h3>
          <p className='leading-relaxed text-slate-700'>
            Azure DevOps pipelines automate the application build, validation,
            Docker image creation, and publishing process. Container images are
            pushed to Azure Container Registry (ACR), providing centralized and
            secure image management for AKS deployments.
          </p>
        </section>

        <section className='rounded-lg border border-amber-200 bg-amber-50 p-4'>
          <h3 className='mb-2 text-lg font-semibold text-amber-800'>
            Kubernetes Deployment with Helm Charts
          </h3>
          <p className='leading-relaxed text-slate-700'>
            Helm charts package Kubernetes application resources into reusable
            and configurable deployment templates. Environment-specific values
            support consistent application deployments across development,
            testing, and production environments while simplifying configuration
            management and version control.
          </p>
        </section>

        <section className='rounded-lg border border-amber-200 bg-amber-50 p-4'>
          <h3 className='mb-2 text-lg font-semibold text-amber-800'>
            GitOps Continuous Delivery with Argo CD
          </h3>
          <p className='leading-relaxed text-slate-700'>
            Argo CD continuously monitors Git repositories and synchronizes the
            desired application state with the AKS cluster. This declarative
            GitOps approach provides deployment consistency, visibility into
            application health, automated synchronization, and controlled
            deployment rollbacks.
          </p>
        </section>

        <section className='rounded-lg border border-amber-200 bg-amber-50 p-4'>
          <h3 className='mb-2 text-lg font-semibold text-amber-800'>
            NGINX Ingress Controller & Traffic Management
          </h3>
          <p className='leading-relaxed text-slate-700'>
            NGINX Ingress Controller manages external HTTP and HTTPS traffic
            entering the Kubernetes cluster. Kubernetes Ingress resources define
            host-based and path-based routing rules, enabling controlled access
            to application services. TLS termination supports secure
            communication between external clients and the cluster ingress
            layer.
          </p>
        </section>

        <section className='rounded-lg border border-amber-200 bg-amber-50 p-4'>
          <h3 className='mb-2 text-lg font-semibold text-amber-800'>
            Containerization & Image Management
          </h3>
          <p className='leading-relaxed text-slate-700'>
            Docker provides consistent application packaging, while Azure
            Container Registry acts as the centralized container image
            repository. Versioned images enable traceable releases and
            consistent deployments across environments.
          </p>
        </section>

        <section className='rounded-lg border border-amber-200 bg-amber-50 p-4'>
          <h3 className='mb-2 text-lg font-semibold text-amber-800'>
            Scalable & Reliable Kubernetes Platform
          </h3>
          <p className='leading-relaxed text-slate-700'>
            Azure Kubernetes Service provides the managed Kubernetes platform
            for running containerized workloads. The solution follows
            declarative configuration, reusable deployment templates, automated
            delivery workflows, and Kubernetes operational practices to improve
            deployment reliability, scalability, and maintainability.
          </p>
        </section>

        <section className='rounded-lg border border-amber-200 bg-amber-50 p-4'>
          <h3 className='mb-2 text-lg font-semibold text-amber-800'>
            Technology Stack
          </h3>
          <p className='leading-relaxed text-slate-700'>
            Microsoft Azure, Azure Kubernetes Service (AKS), Azure DevOps,
            Docker, Azure Container Registry (ACR), Kubernetes, Helm Charts,
            Argo CD, GitOps, NGINX Ingress Controller, Kubernetes Ingress, YAML,
            CI/CD, HTTP/HTTPS Routing, TLS.
          </p>
        </section>
      </div>
    </>
  );
}
