export interface ScreenInfo {
  id: string;
  num: string;
  title: string;
  purpose: string;
  features: string[];
  icon: string;
}

export const screens: ScreenInfo[] = [
  {
    id: "command-center",
    num: "01",
    title: "Security Command Center",
    purpose: "Live overview of agent authority and risk.",
    features: ["KPI tiles: agents, tasks, high-risk, blocked, leases, revoke propagation", "Activity + decision + risk-trend charts", "Grant / denial / revocation event feed", "Coverage card: protected resources vs gaps"],
    icon: "gauge",
  },
  {
    id: "policy-studio",
    num: "02",
    title: "Policy Studio",
    purpose: "Author and govern dynamic permission rules.",
    features: ["Tabs: policies, templates, risk rules, constraints, simulations, versions", "Condition builder, scope, effect, constraints, expiry, approval route", "Simulate, compare, submit approval, publish rollout, rollback", "Validation + impact shown before publish"],
    icon: "scroll",
  },
  {
    id: "agent-authority",
    num: "03",
    title: "Agent Authority Profile",
    purpose: "Identity, trust, current grants and history.",
    features: ["Identity: agent, owner, version, runtime/provenance, environment, status", "Trust/risk indicators with evidence and timestamp", "Tabs: leases, permissions, tasks, constraints, access history, findings", "Requested vs granted scope"],
    icon: "fingerprint",
  },
  {
    id: "runtime-monitor",
    num: "04",
    title: "Runtime Session Monitor",
    purpose: "Observe task execution and validate authority.",
    features: ["Task envelope, current stage, resource/action events, risk changes, lease TTL, policy version", "Timeline: Authorized → Execute → Monitor → Adapt → Revoke/Close", "Permission table: action, resource, decision, constraint, timestamp, evidence", "Blocked-before-execution vs already-completed distinguished"],
    icon: "activity",
  },
  {
    id: "incident-center",
    num: "05",
    title: "Incident & Revocation Center",
    purpose: "Triage violations and contain access.",
    features: ["Summary: severity, impacted agents/tasks/resources, trigger, first-seen, containment, propagation", "Tabs: incidents, revocations, alerts, forensics", "Block, suspend, revoke, quarantine, emergency control, export evidence, resolve", "Confirmation shows exact scope and impact"],
    icon: "siren",
  },
  {
    id: "approval-inbox",
    num: "06",
    title: "Approval Inbox",
    purpose: "Human review of sensitive or irreversible actions.",
    features: ["Queue: agent/task, exact action, target, payload, sensitivity, risk, policy reason, duration, approver role", "Dual-approval requirement visible", "Approve / deny / request changes / escalate", "Approval expires and binds to exact payload"],
    icon: "user-check",
  },
  {
    id: "audit-evidence",
    num: "07",
    title: "Audit & Evidence Workspace",
    purpose: "Defensible, integrity-checked traceability.",
    features: ["Searchable event chain: request → identity → decision → lease → enforcement → approval → monitoring → renewal → revoke", "Filters: tenant, agent, task, resource, decision, policy, time, correlation ID", "Export with integrity metadata and retention label", "Auditor role is read-only"],
    icon: "file-search",
  },
  {
    id: "integrations",
    num: "08",
    title: "Integrations & Coverage",
    purpose: "Connector status and bypass gaps.",
    features: ["Catalog: cloud IAM, API gateway, secrets/PAM, agent framework, data systems, SIEM/SOAR, enterprise apps", "Health, capabilities, last sync, enforcement mode, revoke support, known bypasses, coverage", "Real vs adapter-based vs simulated vs unavailable — labeled honestly"],
    icon: "plug",
  },
];

export const screensMeta = {
  title: "The Console",
  subtitle: "Eight screens from the UI Screen Pack. Try the live demo above — ticking data, working approve / revoke / simulate actions — then browse the spec cards below.",
};
