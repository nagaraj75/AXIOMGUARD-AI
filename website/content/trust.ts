export interface TrustItem {
  id: string;
  title: string;
  detail: string;
  icon: string;
}

export const trustItems: TrustItem[] = [
  {
    id: "fail-closed",
    title: "Fail-closed, never fail-open",
    detail: "Default deny for unknown identity, invalid context, expired or revoked leases, unsupported scope and malformed requests — never bypass by design.",
    icon: "shield-ban",
  },
  {
    id: "scoped",
    title: "Scoped, time-limited grants",
    detail: "Every grant is task-, resource-, action- and constraint-bound, policy-versioned and time-limited. No broad wildcard or standing admin privilege by default.",
    icon: "timer",
  },
  {
    id: "approval-bound",
    title: "Exact-action-bound approval",
    detail: "Approval binds to the exact action, payload, resource, scope and context — a changed request requires fresh review.",
    icon: "user-check",
  },
  {
    id: "propagation",
    title: "Honest revoke propagation",
    detail: "Revocation invalidates central authority and triggers downstream enforcement — propagation and residual access are tracked, never falsely reported as complete.",
    icon: "waypoints",
  },
  {
    id: "no-bypass",
    title: "No bypass, no override",
    detail: "No LLM, agent, UI or agent owner may bypass or modify mandatory policy. Risk scores add controls but cannot override explicit prohibitions.",
    icon: "lock",
  },
  {
    id: "evidence",
    title: "Defensible evidence",
    detail: "Audit integrity, retention and tenant isolation are verified — not implied. Role-specific audit access is read-only.",
    icon: "file-search",
  },
];

export const trustMeta = {
  title: "Non-Negotiables",
  subtitle: "From the GOD++++ build prompt — fail-closed, scoped, exact-bound, honest, evidence-backed.",
};

export const navLinks = [
  { id: "flow", label: "Flow" },
  { id: "pipeline", label: "Pipeline" },
  { id: "compare", label: "Compare" },
  { id: "decisions", label: "Decisions" },
  { id: "screens", label: "Screens" },
  { id: "trust", label: "Trust" },
];

export const siteMeta = {
  name: "AXIOMGUARD",
  product: "AI",
  tagline: "Intelligence to Act. Authority to Control.",
  domain: "Runtime Authority & Permission Intelligence Platform",
};
