# Meridian Context — Codegeist Submission Brief

## Category
- **Primary Category**: Apps for Software Teams
- **Target Bonus Prizes**: Best Agents - Rovo/Assignable agents, Best app with Atlassian MCP, Best apps with Teamwork Graph integration

## The Problem
Teams across Checkout v3 Zero-Downtime Cutover make architectural, legal, and safety decisions in Confluence and Atlas Goals, while engineers and operators ship code and tickets in Jira, Bitbucket, and JSM. When a decision changes, downstream work drifts silently until staging failures or missed sign-offs stall delivery.

## How Meridian Context Uses Teamwork Graph Context
1. **Cross-Silo Graph Traversal**: Queries connected Atlas Goals, Confluence ADRs/Policies, Jira issues, Bitbucket PRs, and JSM incidents to compute full blast radius.
2. **Decision Drift Detection**: Compares binding rules in Confluence decisions against active Jira acceptance criteria and PR contracts.
3. **Rovo & Atlassian MCP Execution**: Exposes `detect-decision-drift`, `assess-ship-readiness`, and `draft-handoff-brief` as both Rovo actions/skills and JSON-RPC 2.0 MCP tools.

## Technology Requirement & Forge Modules
- **Forge Runtime**: `nodejs20.x`
- **Configured Modules**: jira:issuePanel, confluence:contextMenu, rovo:agent + rovo:skill + rovo:action, mcp, graph:connector (Teamwork Graph API)

## 5-Minute Demo Video Outline
- **0:00 – 0:45**: Problem setup — show silent decision drift between Confluence ADR and active Bitbucket PR / Jira work.
- **0:45 – 2:15**: Live Teamwork Graph exploration — trace cross-silo owners, blast radius, and blocked goals.
- **2:15 – 3:45**: Rovo Agent & Atlassian MCP invocation — run `detect-decision-drift` and generate a reconciled handoff brief.
- **3:45 – 4:45**: Reconcile drift in one click, verify ship readiness flips to green, and wrap with Forge installation link.
