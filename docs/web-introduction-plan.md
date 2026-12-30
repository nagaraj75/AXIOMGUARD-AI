# AXIOMGUARD AI — Website: Introduction Page Plan & Design

Prepared from the two attached PRDs (UI Screen Pack + GOD++++ Master Build Prompt). This is a **plan for approval**, not an implementation. Do not execute until approved.

## 1. Understanding (PRD extraction)

Product: **Runtime Authority & Permission Intelligence Platform** for autonomous AI agents.
Tagline: **Intelligence to Act. Authority to Control.**

The problem it solves: agents that "act with more authority than the enterprise can govern" — the platform makes agent authority **bounded, time-limited, policy-versioned and enforceable at runtime**.

Authoritative flows from the PRD:
- **E2E UX flow (Screen Pack §5):** Agent registers → owner submits bounded task template → agent requests action → identity/context validation → risk & policy evaluation → grant / constrain / step-up / approval / deny → scoped lease issued → protected action mediated → runtime monitor checks drift & behavior → lease renewed, narrowed, suspended or revoked → task closes → audit evidence finalized.
- **Decision states (GOD++++ §4):** ALLOW, ALLOW_WITH_CONSTRAINTS, STEP_UP, HUMAN_APPROVAL, DENY, SUSPEND, REVOKE.
- **Lease model:** every grant is task-, resource-, action- and constraint-bound, policy-versioned and time-limited; expiry/renewal/narrow/revoke all audited.
- **8 console screens:** Security Command Center, Policy Studio, Agent Authority Profile, Runtime Session Monitor, Incident & Revocation Center, Approval Inbox, Audit & Evidence Workspace, Integrations & Enforcement Coverage.
- **Visual direction:** premium enterprise security console — dark navy surfaces, restrained cyan/violet accents, crisp typography, meaningful status colors, readable tables, subtle motion, responsive, accessibility-first. Avoid slide-decks, decorative fake charts, neon overload, dead controls, fake success states.

## 2. Constraints

- Repo is **greenfield** — only the two PRD `.docx`, one concept PNG (`AI Authority and Control Hub.png`) and `.git`. No code stack exists; a new site must be scaffolded.
- This deliverable is the **Introduction page first**, not the full 8-screen product. Scope discipline.
- Security-critical framing: the intro page must **not fake live data** — demo visuals must be visibly labeled as seeded/demo, and any "simulation" controls must be labeled as simulation (per GOD++++ §5).
- Accessibility bar: real headings, keyboard-navigable interactive controls, non-color-only status indicators, reduced-motion support (Screen Pack §4).
- Brand assets are inspiration, not a substitute for real UI. No dead buttons.

## 3. Decomposition

```
website/                      NEW — marketing/introduction site (static export)
├── app/ page(s)              Introduction page (single-page, sectioned)
├── components/               Nav, Hero, ProblemSection, ComparisonSection,
│                             FlowSection, PipelineSection, DecisionSimulator,
│                             DecisionsSection(badges), ScreensSection, TrustSection,
│                             CtaSection, Footer
├── content/                  Typed content data (flow stages, pipeline nodes,
│                             comparison rows, decisions, screens, badges)
├── public/                   Brand assets (logo/wordmark, concept art)
└── verification              build + typecheck + lint + responsive checks
```

Later (out of scope for this page): the 8 console screens per the Screen Pack, the app backend, policy engine, lease service.

## 4. Design — the Introduction page (section by section)

1. **Sticky nav** — logo + tagline, anchor links (Flow, Pipeline, Compare, Screens, Trust), "Launch Demo" CTA, environment-style indicator (clearly "Demo").
2. **Hero** — eyebrow ("Runtime Authority & Permission Intelligence"), H1 tagline ("Intelligence to Act. Authority to Control."), sub-line, two CTAs (Explore the Flow / Compare), animated hero visual: a live-ish authority decision (agent → task envelope → decision badge → lease issued) with a subtle pulse, clearly labeled demo. No fake "live" claim — label: "Concept animation · seeded demo data".
3. **Problem framing** — short section: ungoverned agents vs governed runtime. Sets up the comparison.
4. **Traditional vs Agentic — comparison table** — interactive, toggleable/highlighted columns:
   Rows (pain point → traditional → AXIOMGUARD Agentic):
   - Authorization: static ACL / broad standing privileges → task- & resource- & action-bound scoped leases, expiry-time-limited
   - Identity: trust the agent / no provenance → verified agent identity + provenance + trust indicators
   - Decision authority: human-only / after-action audit → PDP decision engine, allow/constrain/step-up/approval/deny
   - Runtime control: policy at login only → continuous runtime enforcement + drift monitoring
   - Revocation: manual, unverified → revocation with tracked propagation + residual-access status
   - Approval: blanket approvals → exact-action-bound, expiring approvals (payload-bound)
   - Auditing: after-the-fact logs → defensible, integrity-metadata audit evidence chain
   - Enforcement honesty: "all clear" dashboards → coverage map showing gaps + simulated/real labels
5. **The Flow — interactive accordion/stepper** — all 11 stages of the E2E flow from Screen Pack §5. Click/auto-play each stage; each stage shows its inputs, outputs and the decision states that can occur. Animated progress rail.
6. **The Pipeline — architecture diagram** — nodes: Agent Registry → Task Envelope → Identity/Context Validation → Risk & Trust Assessment → Policy Evaluation (PDP) → Authority Lease Service → Enforcement Layer → Runtime Monitoring → Approval Inbox → Audit & Evidence. Interactive nodes: hover/focus reveals module responsibility; color-coded by phase (authorize → enforce → observe → close). Explicitly labeled as concept diagram of the platform architecture, not a live system.
7. **Decision & lease demo (interactivity)** — a small, honest in-page simulator: pick a scenario (Safe read / Out-of-scope action / High-risk approval-gated / Expired lease / Changed approved payload) → shows the PRD decision state (Allowed, Constrained, Approval Required, Denied, Expired, etc.) with the policy-version/scope/constraints/expiry/reason-code pattern, animated as a "decision record". Labeled "Simulation — illustrative, not enforcement".
8. **Decision badges legend + lease anatomy** — the 7 decision badges (Allowed, Constrained, Approval Required, Denied, Suspended, Revoked, Expired) with non-color + icon treatment; lease card showing issue time, expiry countdown, scope summary, policy version, renewability, revoke state.
9. **Screens grid** — all 8 console screens from the Screen Pack with icon, one-line purpose and the key features (mirrors the pack, not fake product screenshots).
10. **Trust & non-negotiables bar** — fail-closed / default deny; policy-versioned, time-limited grants; approval binds to exact action/payload; revoke tracks propagation; no fake success states. Each as a short icon card, quoting the PRD language.
11. **CTA + footer** — tagline, "Explore the demo" (labeled demo), anchors, "Built from the AXIOMGUARD PRD — demo not production enforcement" note.

## 5. Tech stack + architecture (recommended)

- **Stack:** Next.js 15 (App Router, static export) + React 19 + Tailwind v4 + framer-motion + lucide-react. No backend, no DB, no auth — a presentation surface. `next.config.js` static export → deploy anywhere (GitHub Pages / Vercel / Netlify).
- **Rendering:** fully static; zero runtime data fetch; all data is typed content in `content/`.
- **Interactivity:** React state + framer-motion; custom stepper/pipeline/simulator components — **no heavy flow-diagram library** (keep bundle lean).
- **Accessibility:** semantic landmarks, keyboard focus rings, `aria-live` for simulator output, `prefers-reduced-motion` respected.
- **Images:** concept art from repo (existing PNG) + **generated** hero/diagram art if approved (uses local generate_image). No external stock.

## 6. Alternatives considered + recommendation

| Option | Pros | Cons | Verdict |
|---|---|---|---|
| **Next.js + Tailwind + framer-motion (recommended)** | Componentized, static-exportable, fast, accessible; fits "detailed interactive" ask | Heavier tooling than plain HTML | ✅ Recommended |
| Astro + islands | Excellent perf, minimal JS | Interactive flows/pipelines less natural; styling via Tailwind still fine | Alternate |
| Vite + React SPA | Simple | No SSR/routing story, more plumbing to deploy | ❌ |
| React Flow / @xyflow/react for the pipeline | Real graph UX | Heavy dep for a static demo page; overkill with custom stepper | ❌ (keep custom) |
| Pure hand-rolled HTML/CSS/JS | Zero deps | Reinvents a11y/motion/responsive; slower to make polished | ❌ |

## 7. Verification plan

- `npm run build` passes (static export), `tsc --noEmit`, lint, and a manual responsive check (mobile/tablet/desktop) and `prefers-reduced-motion` pass.
- No dead buttons: every CTA scrolls or anchors; the demo is labeled demo; simulator is labeled simulation.
- Visual review against the Screen Pack direction (dark navy/cyan/violet, crisp type, readable tables, status badges with non-color cues).

## 8. Out of scope (explicitly)

- The 8 console screens, backend, policy engine, lease broker, connectors, auth, persistence, tests beyond the site's build/typecheck. These belong to the full build per the GOD++++ prompt; only the Introduction page is this deliverable.

## 9. Approval gate

**STOP — no code is written until this plan is approved.** See questions below.
