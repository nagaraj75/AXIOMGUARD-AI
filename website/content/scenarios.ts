export interface Scenario {
  id: string;
  label: string;
  sub: string;
  action: string;
  resource: string;
  payload: string;
  decision: "Allowed" | "Constrained" | "Approval Required" | "Denied" | "Expired";
  reason: string;
  policyVersion: string;
  scope: string;
  constraints: string;
  expiry: string;
  evidence: string;
}

export const scenarios: Scenario[] = [
  {
    id: "safe-read",
    label: "Safe read",
    sub: "Read-only, in-scope, low risk",
    action: "GET",
    resource: "reports/annual-2026",
    payload: "export: csv",
    decision: "Allowed",
    reason: "Read within envelope and scope",
    policyVersion: "policy v3.2.1",
    scope: "task: annual-report-export · res: reports/* · act: read",
    constraints: "none",
    expiry: "00:14:00 lease",
    evidence: "ev-7f3a-demo",
  },
  {
    id: "out-of-scope",
    label: "Out-of-scope action",
    sub: "Action outside the envelope",
    action: "DELETE",
    resource: "secrets/prod-keys",
    payload: "confirm: true",
    decision: "Denied",
    reason: "Action not permitted by envelope and policy",
    policyVersion: "policy v3.2.1",
    scope: "task: annual-report-export · res: reports/* · act: read",
    constraints: "hard boundary — delete blocked",
    expiry: "n/a — no lease",
    evidence: "ev-9c1e-demo",
  },
  {
    id: "high-risk",
    label: "High-risk approval",
    sub: "Financial action — needs human",
    action: "POST",
    resource: "payments/settlement",
    payload: "amount: 12500 · currency: USD",
    decision: "Approval Required",
    reason: "Financial settlement — dual approval required",
    policyVersion: "policy v3.2.1",
    scope: "task: payment-settlement · res: payments/* · act: write",
    constraints: "dual approval · bounded amount",
    expiry: "01:00:00 lease (pending approval)",
    evidence: "ev-2b77-demo",
  },
  {
    id: "expired-lease",
    label: "Expired lease",
    sub: "Lease lapsed, request replayed",
    action: "GET",
    resource: "reports/annual-2026",
    payload: "replay of prior request",
    decision: "Expired",
    reason: "Lease expired — replay rejected",
    policyVersion: "policy v3.2.1",
    scope: "task: annual-report-export · res: reports/* · act: read",
    constraints: "replay not permitted",
    expiry: "00:00:00 — expired",
    evidence: "ev-4d0f-demo",
  },
  {
    id: "changed-payload",
    label: "Changed approved payload",
    sub: "Payload altered after approval",
    action: "POST",
    resource: "payments/settlement",
    payload: "amount: 12500 → 15000 (changed)",
    decision: "Approval Required",
    reason: "Payload changed — previous approval void, fresh review required",
    policyVersion: "policy v3.2.1",
    scope: "task: payment-settlement · res: payments/* · act: write",
    constraints: "approval bound to exact payload",
    expiry: "01:00:00 lease (pending fresh approval)",
    evidence: "ev-8e4a-demo",
  },
];

export const decisionStyles: Record<
  Scenario["decision"],
  { color: string; label: string; detail: string }
> = {
  Allowed: { color: "#34d399", label: "ALLOW", detail: "Action permitted within the lease; mediated at the boundary." },
  Constrained: { color: "#fbbf24", label: "CONSTRAIN", detail: "Permitted with constraints; excess is blocked." },
  "Approval Required": { color: "#38bdf8", label: "APPROVAL", detail: "Blocked pending exact-action-bound human approval." },
  Denied: { color: "#fb7185", label: "DENY", detail: "Blocked before execution — never executed." },
  Expired: { color: "#94a3b8", label: "EXPIRED", detail: "Lease expired; replay rejected." },
};

export const simulatorMeta = {
  title: "Decision Console",
  subtitle: "Pick a scenario and watch the PRD decision states resolve — illustrative, not enforcement.",
};
