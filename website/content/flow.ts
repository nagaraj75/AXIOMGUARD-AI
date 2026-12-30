export interface FlowStage {
  id: string;
  step: number;
  title: string;
  short: string;
  detail: string;
  inputs: string;
  outputs: string;
  decisionStates: string[];
}

export const flowStages: FlowStage[] = [
  {
    id: "register",
    step: 1,
    title: "Agent registers",
    short: "Identity + provenance",
    detail: "An autonomous agent registers with its identity, version, provenance and environment. No agent acts before this is verified.",
    inputs: "Agent identity, owner, runtime, environment",
    outputs: "Verified agent identity + trust baseline",
    decisionStates: ["Identity Unverified"],
  },
  {
    id: "task",
    step: 2,
    title: "Bounded task submitted",
    short: "Envelope + constraints",
    detail: "The owner submits a bounded task template: purpose, scope, resources, actions, constraints, expiry and completion conditions.",
    inputs: "Owner-submitted task envelope",
    outputs: "Bounded Task Envelope (purpose, scope, resources, actions, constraints, expiry)",
    decisionStates: [],
  },
  {
    id: "request",
    step: 3,
    title: "Agent requests action",
    short: "Explicit action request",
    detail: "The agent requests a protected action at runtime. Every action is a request, never an assumption.",
    inputs: "Agent + task envelope",
    outputs: "Action request (target, payload, context)",
    decisionStates: [],
  },
  {
    id: "identity",
    step: 4,
    title: "Identity & context validation",
    short: "Verify who/what and under what context",
    detail: "Identity, tenant, provenance and task context are validated before any policy evaluation. Failure is fail-closed.",
    inputs: "Action request + verified agent identity",
    outputs: "Validated identity + tenant + context",
    decisionStates: ["Identity Unverified"],
  },
  {
    id: "evaluation",
    step: 5,
    title: "Risk & policy evaluation",
    short: "Risk + PDP",
    detail: "Risk and trust assessment plus the policy decision point evaluate the request against versioned policy.",
    inputs: "Validated request + policy version",
    outputs: "Decision: allow / constrain / step-up / approval / deny / suspend / revoke",
    decisionStates: ["Allowed", "Constrained", "Approval Required", "Denied", "Suspended", "Revoked"],
  },
  {
    id: "lease",
    step: 6,
    title: "Scoped lease issued",
    short: "Task-, resource-, action-bound",
    detail: "A time-limited, policy-versioned Authority Lease is issued — bound to the task, resource, action and constraints.",
    inputs: "Allowed/constrained decision",
    outputs: "Lease: expiry, scope, policy version, renewability",
    decisionStates: ["Allowed", "Constrained"],
  },
  {
    id: "enforcement",
    step: 7,
    title: "Protected action mediated",
    short: "Enforcement at the boundary",
    detail: "The protected action is mediated at the resource boundary — never a dashboard-only check. Unsupported scope is blocked before execution.",
    inputs: "Lease + action",
    outputs: "Mediated action or blocked-before-execution",
    decisionStates: ["Constrained", "Denied"],
  },
  {
    id: "monitoring",
    step: 8,
    title: "Runtime monitoring",
    short: "Drift & behavior checks",
    detail: "Runtime monitor checks drift and anomalous behavior continuously against the envelope and lease.",
    inputs: "Lease + execution events",
    outputs: "Drift/anomaly signals → re-evaluation",
    decisionStates: ["Constrained", "Suspended", "Revoked"],
  },
  {
    id: "lifecycle",
    step: 9,
    title: "Lease renewed, narrowed, suspended or revoked",
    short: "Continuous lifecycle",
    detail: "The lease is renewed, narrowed, suspended or revoked based on monitoring, policy updates or incidents. Every change is audited.",
    inputs: "Monitoring signal + policy",
    outputs: "Lease state change + audit trail",
    decisionStates: ["Constrained", "Suspended", "Revoked", "Expired"],
  },
  {
    id: "close",
    step: 10,
    title: "Task closes",
    short: "Completion or end",
    detail: "The task completes or terminates. Nothing is silently closed — the task ends with a terminal state.",
    inputs: "Lease + task envelope",
    outputs: "Task state: completed / failed / closed",
    decisionStates: [],
  },
  {
    id: "audit",
    step: 11,
    title: "Audit evidence finalized",
    short: "Defensible evidence",
    detail: "The full event chain — request, identity, policy version, decision, lease issue, enforcement, approvals, monitoring, renewal, revoke — is finalized as integrity-metadata audit evidence.",
    inputs: "All prior stages",
    outputs: "Integrity-checked audit evidence chain",
    decisionStates: [],
  },
];

export const flowStagesMeta = {
  title: "The Runtime Authority Flow",
  subtitle: "End-to-end, from registration to audit evidence — every stage is explicit, time-limited and audited.",
};
