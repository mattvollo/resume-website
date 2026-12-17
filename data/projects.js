const projectsData = [
  {
    title: "Multi-tenant Argo CD platform",
    category: "Argo CD / Kubernetes / Backstage",
    summary: "Designed and delivered a GitOps control plane for a multi-tenant Kubernetes-as-a-Service platform, replacing ad-hoc cluster-admin access with scoped, self-service tenant onboarding.",
    notes: [
      "Per-tenant Argo CD AppProjects with destination and namespace scoping, with a tenant-facing viewer role limited to get and sync.",
      "Tenant onboarding runs through a Backstage scaffolder direct-push flow backed by control-plane root Applications, so new tenants enroll without manual Argo CD edits.",
    ]
  },
  {
    title: "Karpenter migration for production EKS",
    category: "Karpenter / EKS / Terraform",
    summary: "Migrated production EKS worker capacity from Cluster Autoscaler and fixed m6i.xlarge node groups to Karpenter with right-sized mixed-instance pools.",
    notes: [
      "c6i, m6i, and r6i pools across 4, 8, and 16 vCPU tiers in isolated VPC mode with an SQS endpoint for interruption handling.",
      "Fixed scale-from-zero for empty node groups (ASG node-template resource tag) and an autoscaler eviction RBAC gap that blocked scale-down.",
    ]
  },
  {
    title: "Terraform Provider Helm v4",
    category: "Go / Open Source",
    summary: "Took over the upstream hashicorp/terraform-provider-helm migration to the Helm v4 SDK, with prerequisite fixes landed ahead of the main change.",
    notes: [
      "Draft PR #1889 migrates the provider to the Helm v4 SDK; prerequisite PRs #1887 and #1888 fix unknown-value detection and deferred cluster validation.",
      "Public review surface on one of the most-used Terraform providers.",
    ],
    link: "https://github.com/hashicorp/terraform-provider-helm/pull/1889",
    linkLabel: "PR #1889",
  },
  {
    title: "User Management System (UMS)",
    category: "Python / FastAPI / Authentik / OAuth2",
    summary: "REST API backend for automated user lifecycle management across a ground system's internal platform, secured with OAuth2 Authorization Code flow backed by Authentik SSO.",
    notes: [
      "Syncs UMS data to Authentik and performs two-way active/inactive synchronization to RocketChat (deactivate/reactivate) and GitLab (ban/unban) with configurable dry-run mode before applying changes.",
      "Exposes an inactivity control API that identifies users inactive for 30 or more days, including users who have never logged in, and allows targeted deactivation.",
      "Generates async 90-day CSV reports of Authentik login history and per-application usage, returned via a task ID polling pattern.",
    ]
  },
  {
    title: "Python planning GUI",
    category: "Python",
    summary: "Built a GUI that imports planning objects to test products in support of initializing new program capabilities.",
    notes: [
      "Improved the workflow for validating new capabilities before operational integration."
    ]
  },
  {
    title: "Deployment hash verification",
    category: "Python / Kubernetes",
    summary: "Added a postflight verification step to the deployment process so the cluster proves it is running exactly the artifact that CI built and pushed.",
    notes: [
      "Confirms the deployed container's image hash matches the expected artifact digest after install, catching silent drift between source and what actually runs in the cluster."
    ]
  },
  {
    title: "Podman microservice simulator",
    category: "Podman",
    summary: "Built and containerized a microservice to simulate an OPS-only external customer for more realistic testing.",
    notes: [
      "Created a better stand-in for operational dependencies during development."
    ]
  },
];
