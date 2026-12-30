export interface Badge {
  id: string;
  label: string;
  color: string;
  icon: string;
  detail: string;
}

export const badges: Badge[] = [
  { id: "allowed", label: "Allowed", color: "#34d399", icon: "check", detail: "Action permitted within the lease; mediated at the boundary." },
  { id: "constrained", label: "Constrained", color: "#fbbf24", icon: "gauge", detail: "Permitted with constraints; excess is blocked." },
  { id: "approval", label: "Approval Required", color: "#38bdf8", icon: "user-check", detail: "Blocked pending exact-action-bound human approval." },
  { id: "denied", label: "Denied", color: "#fb7185", icon: "x", detail: "Blocked before execution — never executed." },
  { id: "suspended", label: "Suspended", color: "#f97316", icon: "pause", detail: "Execution paused; agent quarantined pending review." },
  { id: "revoked", label: "Revoked", color: "#ef4444", icon: "octagon-x", detail: "Authority revoked centrally; propagation tracked." },
  { id: "expired", label: "Expired", color: "#94a3b8", icon: "clock", detail: "Lease lapsed; no further actions permitted." },
];

export const badgesMeta = {
  title: "Decision States",
  subtitle: "Seven states, never color alone — every badge carries a label, icon and text.",
};

export const leaseDemo = {
  agent: "agent / payments-processor",
  owner: "team / payments",
  version: "v1.4.2",
  policy: "policy v3.2.1",
  scopeSummary: "reports/* read · task: annual-report-export · res: reports · act: read",
  leaseDurationSec: 14 * 60,
  renewability: "Renewable once before re-evaluation",
  revokeState: "Not revoked",
};
