# Tradesman Sites

Automated pipeline: Google Sheet lead → deployed demo site.

## Stack (pinned — do not change)
React 18 + Vite + TypeScript + Tailwind CSS v3 + shadcn/ui + react-router-dom v6
Montserrat (headings) + Open Sans (body)

## Where things live
- Agents: .claude/agents/
- Skills: .claude/skills/
- Template (do not edit per-client): _template/
- Per-client working dir: sites/[slug]/
- Per-client deployed repo: github.com/PatrickCarroll11/[slug]-website
- Contracts: docs/DATA_CONTRACTS.md — every JSON handoff is defined here
- Quality bar: docs/QUALITY_BAR.md — what good looks like

## Hard rules
1. Every agent output is JSON matching its contract in DATA_CONTRACTS.md.
2. No agent rewrites the template. Agents fill the template via the
   build-tradesman-site skill.
3. Vision-requiring agents (branding) MUST receive images as vision inputs,
   never as path strings.
4. Deploy agent NEVER runs unless polish agent has run and approved.
5. Focus trade: PLUMBERS. Other trades are stretch goals.

## How to start a build
/new-site <client-slug>
The orchestrator reads sites/[slug]/inputs/sheet-row.json and runs the pipeline.

## When in doubt
Check docs/QUALITY_BAR.md and ask: would a Lovable output look like this?
If no, fix it.
