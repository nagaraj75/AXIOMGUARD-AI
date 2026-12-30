export interface ComparisonRow {
  id: string;
  pain: string;
  traditional: string;
  agentic: string;
  why: string;
}

export const comparisonRows: ComparisonRow[] = [
  {
    id: "authorization",
    pain: "Authorization",
    traditional: "Static ACL lists and broad standing privileges, granted once and never re-checked.",
    agentic: "Task-, resource-, action- and constraint-bound leases — time-limited, policy-versioned, expiry-time-checked.",
    why: "A standing grant is a permanent attack surface; a lease bounds blast radius and self-expires.",
  },
  {
    id: "identity",
    pain: "Identity & provenance",
    traditional: "Trust the agent; identity is a label, provenance is unverifiable.",
    agentic: "Verified agent identity, owner, version and runtime provenance — trust posture is inspectable at every decision.",
    why: "Unverified identity makes every downstream check unreliable.",
  },
  {
    id: "decision",
    pain: "Decision authority",
    traditional: "Humans decide once, after the fact; automation runs on trust.",
    agentic: "Policy decision point per action: allow, constrain, step-up, human approval, deny, suspend, revoke.",
    why: "Every action is a fresh, explainable decision — not a one-time human grant.",
  },
  {
    id: "runtime",
    pain: "Runtime control",
    traditional: "Policy checked at login; runtime behavior is ungoverned.",
    agentic: "Continuous enforcement at the resource boundary + runtime drift monitoring.",
    why: "Login-time checks cannot see behavior that changes mid-task.",
  },
  {
    id: "revocation",
    pain: "Revocation",
    traditional: "Manual, unverified revocation that silently leaves residual access.",
    agentic: "Revocation with tracked propagation: accepted → propagating → confirmed → failed → retrying → residual-access-unknown.",
    why: "A revoke that cannot report propagation is a false success state.",
  },
  {
    id: "approval",
    pain: "Approval",
    traditional: "Blanket or broad approvals that outlive the request.",
    agentic: "Exact-action-bound, expiring approvals — a changed payload requires fresh review.",
    why: "A stale approval covering a changed action is the classic privilege-escalation path.",
  },
  {
    id: "audit",
    pain: "Audit",
    traditional: "After-the-fact logs with no integrity metadata.",
    agentic: "Defensible, integrity-metadata audit evidence chain — request → identity → decision → lease → enforcement → approval → monitoring → renewal → revoke.",
    why: "Evidence must be defensible in an incident, not just present.",
  },
  {
    id: "honesty",
    pain: "Honesty & coverage",
    traditional: "Dashboards report 'all clear'; gaps and unsupported connectors are hidden.",
    agentic: "Coverage map shows protected resources vs known gaps; real vs adapter-based vs simulated vs unavailable is labeled.",
    why: "A gap hidden on a dashboard is a gap in production.",
  },
];

export const comparisonMeta = {
  title: "Traditional vs Agentic",
  subtitle: "Same platform question — what governs an agent in the moment it acts — answered two ways.",
};
