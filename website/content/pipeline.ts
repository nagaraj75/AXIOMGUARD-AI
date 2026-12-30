export interface PipelineNode {
  id: string;
  label: string;
  phase: "authorize" | "enforce" | "observe" | "close";
  responsibility: string;
  prerequisite: string;
}

export const pipelineNodes: PipelineNode[] = [
  {
    id: "agent-registry",
    label: "Agent Registry",
    phase: "authorize",
    responsibility: "Identity, owner, version, provenance and trust posture for every agent.",
    prerequisite: "Register before act",
  },
  {
    id: "task-envelope",
    label: "Task Envelope",
    phase: "authorize",
    responsibility: "Purpose, scope, resources, actions, constraints, expiry and completion conditions.",
    prerequisite: "Bounded task submitted",
  },
  {
    id: "identity-validation",
    label: "Identity & Context Validation",
    phase: "authorize",
    responsibility: "Verify who/what and under what context — tenant, provenance, task validity.",
    prerequisite: "Verified identity + task",
  },
  {
    id: "risk-trust",
    label: "Risk & Trust Assessment",
    phase: "authorize",
    responsibility: "Explainable risk and trust scoring — bounded influence over policy, never over prohibitions.",
    prerequisite: "Validated request",
  },
  {
    id: "pdp",
    label: "Policy Evaluation (PDP)",
    phase: "authorize",
    responsibility: "Deterministic decision: ALLOW / ALLOW_WITH_CONSTRAINTS / STEP_UP / HUMAN_APPROVAL / DENY / SUSPEND / REVOKE.",
    prerequisite: "Risk + policy version",
  },
  {
    id: "lease",
    label: "Authority Lease Service",
    phase: "enforce",
    responsibility: "Short-lived, policy-versioned, task-, resource-, action- and constraint-bound leases with expiry and renewal.",
    prerequisite: "Allowed/constrained decision",
  },
  {
    id: "enforcement",
    label: "Enforcement Layer",
    phase: "enforce",
    responsibility: "Protected action is mediated at the resource boundary — dashboard-only checks are not enforcement.",
    prerequisite: "Lease + action",
  },
  {
    id: "monitoring",
    label: "Runtime Monitoring",
    phase: "observe",
    responsibility: "Drift and anomaly detection against the envelope, continuously.",
    prerequisite: "Lease in force",
  },
  {
    id: "approval-inbox",
    label: "Approval Inbox",
    phase: "observe",
    responsibility: "Exact-action-bound, expiring approvals — changed payload requires fresh review.",
    prerequisite: "Approval-required decision",
  },
  {
    id: "audit",
    label: "Audit & Evidence",
    phase: "close",
    responsibility: "Defensible, integrity-metadata event chain: request → identity → decision → lease → enforcement → approval → monitoring → renewal → revoke.",
    prerequisite: "All prior stages",
  },
];

export const pipelinePhases: Record<PipelineNode["phase"], { label: string; color: string }> = {
  authorize: { label: "Authorize", color: "#22d3ee" },
  enforce: { label: "Enforce", color: "#a78bfa" },
  observe: { label: "Observe", color: "#34d399" },
  close: { label: "Close", color: "#fbbf24" },
};

export const pipelineMeta = {
  title: "The Runtime Pipeline",
  subtitle: "From registration to audit evidence — ten modules, deterministic at the policy boundary.",
};
