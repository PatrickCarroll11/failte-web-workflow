# Tradesman Sites — Master Project Plan

## 1. What this project is

An automated pipeline that turns a Google Sheet row (tradesman lead) into a
deployed demo website. Used as a sales tool: free demo → client reviews →
client pays → handover.

Replaces a previous manual workflow of:
  ChatGPT (research + colour extraction + copy) → Lovable (build) → manual polish

The goal of this project is to match or exceed the quality of that manual
workflow while running unattended from a single sheet row.

## 2. The core problem we are solving

Previous automation attempts produced sites that were structurally correct
but visibly worse than the Lovable outputs. The quality gap is not about
the model — it is about missing scaffolding. Lovable's quality comes from:

  - An opinionated React + Tailwind + shadcn starter
  - An invisible system prompt encoding design taste
  - A copywriting voice baked into defaults
  - Implicit visual review

This project recreates that scaffolding explicitly: as skills, agent
contracts, a pinned template, and a dedicated polish pass.

## 3. Non-negotiable principles

1. **One job per agent.** Every agent has a single input contract and a
   single output contract. No agent does "some research and then some
   building."

2. **Every handoff is structured JSON.** No free-text handoffs between
   agents. Contracts live in `docs/DATA_CONTRACTS.md` and are the source
   of truth.

3. **The template is pinned.** Agents do not redesign the template. They
   fill it. Template changes happen deliberately, by a human, in
   `_template/`.

4. **Vision inputs must be passed as images, not file paths.** Any agent
   that needs to see something (logo, screenshot) receives it as a vision
   input. Passing a path string and hoping the model infers is banned.

5. **Every build goes through a polish pass before deploy.** The build
   agent's output is never the final output.

6. **One trade at a time for quality.** Get plumbers gorgeous end-to-end
   before generalising to electricians, roofers, etc.

7. **The quality bar is documented.** `docs/QUALITY_BAR.md` contains
   annotated Lovable reference sites. If the output doesn't match the
   bar, it doesn't ship.

## 4. Project structure

```
tradesman-sites/
├── CLAUDE.md                          # Constitution. Read every session.
├── PROJECT_PLAN.md                    # This file.
├── README.md                          # How to run the pipeline.
│
├── docs/
│   ├── ARCHITECTURE.md                # Diagram + agent topology
│   ├── DATA_CONTRACTS.md              # Every JSON schema, single source of truth
│   ├── QUALITY_BAR.md                 # Annotated reference sites + checklist
│   └── RUNBOOK.md                     # How to kick off a build, debug, etc.
│
├── .claude/
│   ├── agents/
│   │   ├── orchestrator.md
│   │   ├── research.md
│   │   ├── branding.md
│   │   ├── facebook-albums.md
│   │   ├── copy.md
│   │   ├── build.md
│   │   ├── polish.md
│   │   └── deploy.md
│   ├── skills/
│   │   ├── build-tradesman-site/      # Mechanical: template → filled site
│   │   ├── tradesman-research-brief/  # Research schema + quality rules
│   │   ├── tradesman-copywriting/     # Voice, anti-patterns, examples
│   │   ├── tradesman-visual-polish/   # Final-pass review checklist
│   │   ├── logo-colour-extraction/    # Vision-first, contract-driven
│   │   ├── logo-background-removal/   # bg removal + header colour logic
│   │   └── facebook-album-builder/    # Apify JSON → projects.json
│   └── commands/
│       └── new-site.md                # /new-site <client-slug>
│
├── _template/                         # React + Vite + Tailwind + shadcn
│                                      # Cloned per client. Do not edit per-client.
│
├── samples/
│   ├── logos/                         # Test logos for branding agent
│   ├── apify-exports/                 # Test Apify JSON dumps
│   └── reference-sites/               # Screenshots + URLs of Lovable outputs we love
│
├── sites/
│   └── [client-slug]/
│       ├── inputs/
│       │   ├── sheet-row.json
│       │   ├── logo.png
│       │   └── apify-export.json
│       ├── briefs/
│       │   ├── research-brief.json
│       │   ├── brand-tokens.json
│       │   ├── copy-brief.json
│       │   └── projects.json
│       └── site/                      # The actual React project, cloned from _template/
│                                      # Pushed to per-client GitHub repo on deploy.
│
└── tools/
    ├── apify-to-albums.py             # Groups Apify posts into albums
    ├── remove-bg.py                   # Calls rembg for logo bg removal
    ├── sample-corner-colour.py        # Samples corner pixels for header colour
    └── unsplash-search.py             # Queries Unsplash API for hero/project images
```

## 5. CLAUDE.md — the constitution

This file sits at the project root. Claude Code reads it every session.
Keep it short. It should contain:

```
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
```

## 6. The agent topology

```
        Sheet row
            │
            ▼
    ┌───────────────┐
    │  Orchestrator │  reads inputs, writes sheet-row.json, coordinates rest
    └───────────────┘
            │
            ├─────► Research agent
            │         reads: sheet-row.json, optional facebook URL, web
            │         writes: research-brief.json
            │
            ├─────► Branding agent    (can run parallel with research)
            │         reads: logo.png (as VISION INPUT)
            │         writes: brand-tokens.json, logo-nobg.png
            │         if no logo: picks trade-default palette
            │
            ├─────► Facebook albums agent
            │         if apify-export.json present:
            │           reads it, downloads images, writes projects.json
            │           with has_real_projects: true
            │         if not:
            │           calls unsplash-search for 6 trade-appropriate
            │           images, writes projects.json with
            │           has_real_projects: false and placeholder titles
            │
            ├─────► Copy agent
            │         reads: research-brief.json
            │         writes: copy-brief.json
            │
            ├─────► Build agent
            │         reads: research-brief, brand-tokens, copy-brief,
            │                projects.json, _template/
            │         writes: sites/[slug]/site/ (working React app)
            │
            ├─────► Polish agent
            │         reads: sites/[slug]/site/ (builds + takes screenshots)
            │         writes: fixes applied to site/
            │
            └─────► Deploy agent
                      reads: sites/[slug]/site/
                      writes: pushes to per-client GitHub repo,
                              returns live GitHub Pages URL
```

## 7. Data contracts (the single most important section)

These schemas go in `docs/DATA_CONTRACTS.md`. Every agent reads/writes
exactly these shapes. If an agent wants to add a field, the contract is
updated first.

### research-brief.json

```json
{
  "client_slug": "smith-plumbing",
  "business_name": "Smith Plumbing",
  "owner_first_name": "John",
  "trade": "plumber",
  "town": "Naas",
  "county": "Kildare",
  "local_area": ["Kildare", "South Dublin", "Wicklow"],
  "phone": "0851234567",
  "phone_display": "085 123 4567",
  "email": "john@smithplumbing.ie",
  "years_experience": 15,
  "certifications": ["RGI Registered", "Fully Insured"],
  "services": [
    {
      "title": "Emergency Callouts",
      "description": "24/7 response to leaks, burst pipes, no heat.",
      "icon_hint": "Droplets"
    }
  ],
  "usps": [
    "Same-day callouts within 30km of Naas",
    "Fixed-price quotes — no surprise bills"
  ],
  "facebook_url": "https://facebook.com/...",
  "has_logo": true,
  "logo_path": "inputs/logo.png",
  "research_sources": ["facebook.com/smithplumbing", "google-business-listing"],
  "research_confidence": "high"
}
```

### brand-tokens.json

```json
{
  "source": "logo",
  "logo_description": "Green wrench inside a blue circle on white background",
  "primary_hex": "#1a6fa8",
  "primary_hsl": "207 74% 38%",
  "primary_light_hsl": "207 74% 92%",
  "header_bg_hsl": "0 0% 100%",
  "hero_overlay_start_hsl": "207 74% 38%",
  "hero_overlay_end_hsl": "150 10% 15%",
  "contrast_white_on_primary": 5.2,
  "contrast_passes_aa": true,
  "adjustments_made": "None",
  "logo_bg_removed_path": "inputs/logo-nobg.png",
  "secondary_hex": null
}
```

Note: HSL values are space-separated, no `hsl()` wrapper. This matches
what `src/index.css` expects in the template.

### copy-brief.json

```json
{
  "meta": {
    "page_title": "Smith Plumbing | Plumber in Naas, Co. Kildare",
    "description": "RGI-registered plumber in Naas. Same-day callouts, fixed-price quotes. Call John on 085 123 4567."
  },
  "hero": {
    "headline_line_1": "Plumbing in Naas",
    "headline_line_2": "Done Right, First Time",
    "subheadline": "RGI-registered. Fully insured. Same-day callouts across Kildare."
  },
  "why_choose_us": {
    "paragraph": "...",
    "reasons": ["8 specific, trade-relevant points"]
  },
  "services": [
    {"title": "...", "description": "max 2 sentences, specific, no filler"}
  ],
  "about": {"paragraphs": ["paragraph 1", "paragraph 2"]},
  "testimonials": [
    {"quote": "...", "author": "Mary", "location": "Co. Kildare", "job_type": "boiler replacement"}
  ],
  "faq": [{"question": "...", "answer": "..."}],
  "cta_section": {"headline": "...", "body": "..."}
}
```

### projects.json

```json
{
  "has_real_projects": false,
  "section_label": "Example work — real photos to follow",
  "projects": [
    {
      "id": "example-kitchen",
      "title": "Example kitchen refit",
      "category": "Kitchens",
      "cover_image": "/assets/projects/example-kitchen/cover.jpg",
      "images": ["/assets/projects/example-kitchen/1.jpg"],
      "is_placeholder": true
    }
  ],
  "categories": ["Kitchens", "Bathrooms", "Boilers"]
}
```

When `has_real_projects: true`, section_label is `"Recent work"`, titles
are specific ("Bathroom refit — Naas"), and `is_placeholder: false` on
every project.

## 8. The skills

### 8.1 `build-tradesman-site` (mechanical)

Already exists from previous project. Clean it up so every instruction
references the data contracts above rather than free text. This skill
owns the **file-by-file wiring** only. It does not own voice, colour
judgment, or copy quality.

### 8.2 `tradesman-research-brief`

Schema for `research-brief.json` plus rules for how to research:

1. If a Facebook URL exists, read it first
2. If a company website exists, read that next
3. Google Business Profile for reviews and hours
4. Trade-defaults for anything still missing

Quality criteria: minimum of 6 services, at least 3 USPs, town and county
confirmed, phone in both raw and display format.

### 8.3 `tradesman-copywriting` (biggest leverage on the Lovable gap)

**Voice rules**
- Direct. Short sentences. No warm-up phrases.
- Local. Name the town. Name the county.
- Specific over abstract. "Same-day callouts within 30km" beats "quick response".
- No jargon unless trade-specific and audience-expected.
- Never open with "Welcome to X" or "At X, we..."

**Banned clichés** (hard list)
- "Quality workmanship"
- "Competitive pricing"
- "Years of experience" (use the actual number)
- "Your local experts"
- "No job too big or too small"
- "Fully qualified" (use the specific qualification)

**Hero headline formula**
- Max 60 characters
- Must include either the trade + town OR a concrete benefit
- Two-line split at a natural break
- Example: "Plumbing in Naas / Done Right, First Time"

**Service description pattern**
- Sentence 1: what it is, who it's for
- Sentence 2: one specific differentiator
- Max 2 sentences total.

**Before/after examples** (at least 6 real ones)

BAD:
> "At Smith Plumbing, we pride ourselves on quality workmanship and
>  competitive pricing. With years of experience serving the local
>  community, we are your go-to experts for all your plumbing needs."

GOOD:
> "RGI-registered plumber covering Kildare and south Dublin. Same-day
>  callouts, fixed-price quotes, no surprise bills."

**Per-trade vocab banks**
- Plumber: leaks, burst pipes, boilers, emergencies, RGI, pressure, no heat, bathroom refit
- Electrician: RECI, safety cert, rewires, EV chargers, fuse board
- Roofer: slates, storm damage, guarantee, flashing, gutters, insurance jobs

**FAQ pattern**
Five questions real customers Google before hiring. For plumbers:
"How much does a boiler service cost?", "Do you do emergency callouts
at weekends?", "Are you RGI registered?"

### 8.4 `tradesman-visual-polish`

Final-pass checklist for the polish agent:

- Hero readable on mobile? (test at 375px)
- Hero headline under 60 chars?
- Primary CTA above fold, phone-number-is-a-link?
- Services use filled icons with coloured-tinted backgrounds?
- Testimonials include job type, not just a name?
- Consistent vertical rhythm — no cramped or floating sections?
- Phone numbers clickable everywhere?
- WhatsApp link uses international format `353XXXXXXXXX`?
- Colour primary used only for: top bar, buttons, active nav, accents?
- No grey text on white under WCAG AA?

**Image rules — hero**
- Unsplash only
- Query pattern: `{trade} {specific-action}` (e.g. "plumber fixing pipe")
- Horizontal orientation, min 1920px wide
- Text-safe composition: room for overlay on left or right third
- Banned subjects: handshakes, generic toolboxes, staged smiling-in-hi-vis,
  "businessman with clipboard", stock shots that scream stock

**Image rules — project section**
- If `has_real_projects: true`: use the supplied Apify images
- If `has_real_projects: false`: use 6 Unsplash images per trade, grouped
  into 3 placeholder project cards
- When placeholder: section heading changes to "Example work — real photos
  to follow", titles use "Example kitchen refit" / "Example bathroom
  install" patterns, never name a town or date
- When placeholder: a subtle note under the heading reads "Photos below
  are examples — I'll replace them with {firstName}'s own work when we
  go live"

### 8.5 `logo-colour-extraction`

The one that's been failing. New version:

1. Receives the logo as a **vision input** (image attached to the call),
   never as a path string
2. Forces a reasoning step: agent describes what it sees before committing
3. Applies taste rules:
   - Ignore white/black/grey unless clearly intentional
   - Prefer saturated over muted
   - If primary lightness < 35%, lighten for web button use
   - If primary lightness > 70%, it's a tint — look deeper
   - WCAG AA contrast check against white text; adjust if failing
4. Outputs only JSON matching `brand-tokens.json`
5. On no-logo, picks a trade-default

**Trade-default colour table**
- Plumber: `#1a6fa8` (mid blue)
- Electrician: `#d97706` (amber)
- Builder: `#78350f` (earthy brown)
- Roofer: `#334155` (slate)
- Painter: `#7c3aed` (violet)
- Carpenter: `#92400e` (wood brown)
- Gas engineer: `#0f766e` (teal)
- Tiler: `#475569` (cool grey)
- Landscaper: `#16a34a` (green)

### 8.6 `logo-background-removal`

Calls `rembg` via `tools/remove-bg.py`. Samples the original logo's four
corners — if they agree, that's the header background colour. If they
disagree, default to white.

### 8.7 `facebook-album-builder`

If `apify-export.json` present: reads it, groups posts into albums by
keyword and date, downloads images, writes `projects.json` with
`has_real_projects: true`.

If absent: calls `tools/unsplash-search.py` for 6 trade-appropriate
images, creates 3 placeholder projects, writes `projects.json` with
`has_real_projects: false` and placeholder titles.

Rule: if fewer than 2 real albums can be built from Apify data, treat as
absent and fall back to placeholders. Half-empty galleries are worse
than clearly-labelled examples.

### 8.8 (External) `frontend-design`

Anthropic ships this. Loaded by build and polish agents.

## 9. The agents

### 9.1 orchestrator.md
Reads `sheet-row.json`, invokes other agents in order, no domain logic.

### 9.2 research.md
Input: sheet row + optional URLs. Uses `tradesman-research-brief` +
web search. Output: `research-brief.json`.

### 9.3 branding.md
**Get this right first.** Subagent call must attach the logo as an
image. Uses `logo-colour-extraction` + `logo-background-removal`.
Output: `brand-tokens.json` + `logo-nobg.png`.

### 9.4 facebook-albums.md
Inputs: `apify-export.json` path from sheet, OR trade from research.
Tools: Python scripts. Output: `projects.json` + downloaded images.

### 9.5 copy.md
Input: `research-brief.json`. Uses `tradesman-copywriting`.
Output: `copy-brief.json`. Must self-check against banned-clichés list
before returning.

### 9.6 build.md
Inputs: all four JSON briefs + `_template/`. Uses `build-tradesman-site`
+ `frontend-design`. Output: working React app. Forbidden from inventing
copy — all strings come from briefs.

### 9.7 polish.md
Input: built site. Can run `npm run dev`, take screenshots, read
rendered HTML. Uses `tradesman-visual-polish` + `frontend-design`.
Output: fixes + `polish-report.md`. Must produce the report even if
nothing changed.

### 9.8 deploy.md (demo phase)
Input: approved site. Pushes to per-client GitHub repo, triggers Pages
deploy via Actions. Returns live URL. Refuses to run if `polish-report.md`
is missing.

Handover-phase deploy agent (Netlify + custom domain + contact form):
build later, when first client signs up.

## 10. Tools

- `tools/remove-bg.py` — wraps `rembg`, writes `logo-nobg.png`
- `tools/sample-corner-colour.py` — reads 4 corners, returns majority colour
- `tools/apify-to-albums.py` — Apify JSON → grouped albums + downloads
- `tools/unsplash-search.py` — queries Unsplash API, returns top landscape
  result. Requires `UNSPLASH_ACCESS_KEY` in `.env`. Free tier: 50
  requests/hour, plenty for this use case.

## 11. The quality bar document

`docs/QUALITY_BAR.md` contains:

1. **Three Lovable outputs you're proud of** — URLs, screenshots,
   annotations per section explaining what makes them good
2. **Two or three Claude outputs that disappointed you** — with
   annotations on what's wrong
3. **A derived checklist** — intersection of "what the good ones do"
   and "what the bad ones miss". Source material for
   `tradesman-visual-polish`.

## 12. Order of build

Priority order, aiming for end-to-end plumber shipping before anything else:

1. **Week 1 — Foundations**
   - Project structure scaffold
   - `_template/` copied from your best existing template
   - `CLAUDE.md` + `DATA_CONTRACTS.md` written
   - `QUALITY_BAR.md` drafted with reference Lovable sites

2. **Week 2 — Biggest quality gaps**
   - `logo-colour-extraction` skill + branding agent with vision input
   - Tested in isolation on 5 sample logos
   - `tradesman-copywriting` skill drafted with real before/after examples
   - Copy agent tested in isolation

3. **Week 3 — Pipeline wiring**
   - Orchestrator + research + build
   - First full plumber site end-to-end
   - Side-by-side with Lovable plumber site

4. **Week 4 — Polish pass**
   - Polish agent + `tradesman-visual-polish`
   - Run on week-3 site and measure delta

5. **Week 5 — Second trade**
   - Add electrician to copywriting skill + colour defaults
   - Build demo electrician site without touching agent code

If step 5 requires code changes beyond skills/data, the architecture is
leaking — fix before adding more trades.

## 13. What success looks like

- Paste a Google Sheet row, get a deployed site in under 15 minutes
- Side-by-side with a Lovable equivalent, a stranger can't tell which
  is which — or prefers yours
- Adding a new trade is a skill update, not an agent rewrite
- 80% of builds pass polish with no manual intervention
- Zero sites ship with grey-on-white text, generic hero copy, or wrong
  brand colours

## 14. Known pitfalls from the previous project

1. Colour extraction agent was not receiving the logo as a vision input.
   Fix: branding agent must attach image to its sub-call.
2. No data contracts between agents. Fix: JSON schemas in DATA_CONTRACTS.md.
3. No polish pass. Fix: dedicated polish agent with own skill and checklist.
4. Copywriting taste was implicit. Fix: `tradesman-copywriting` with
   banned clichés, formulas, and before/after examples.
5. FastAPI + Apify piece was partially orphaned. Fix: manual Apify
   export, referenced from sheet, consumed by one named agent.

## 15. Resolved decisions

1. **Image strategy: Unsplash-first, stock as labelled placeholder**
   - Hero: Unsplash, query pattern `{trade} {action}`, horizontal,
     text-safe composition, min 1920px
   - Project section: if real Apify-exported client photos are available,
     use them. If not, use 6 Unsplash images grouped into 3 placeholder
     project cards.
   - Placeholder cards must use generic titles ("Example kitchen refit",
     "Example boiler install") — never specific towns or dates
   - A small "Example work — real photos to follow" label appears above
     the section when has_real_projects = false, so the client knows
     what they're seeing
   - Handover expectation: if the client signs up, they send real photos
     and the project section is replaced. This is communicated during
     the demo call.
   - Build agent writes `has_real_projects: true|false` into projects.json
     so the template can render the appropriate label
   - Rules codified in tradesman-visual-polish skill

2. **Hosting: GitHub Pages for demo, Netlify for handover**
   - Demo phase deploy agent: pushes to per-client GitHub repo, deploys
     to Pages via Actions
   - Handover phase deploy agent: migrates to Netlify with custom domain
     + working contact form via Netlify Forms
   - Do not build the handover agent until first paying client

3. **Repo architecture: monorepo for automation, separate repos for clients**
   - `tradesman-sites/` is the private automation monorepo — agents,
     skills, template, per-client working directories
   - Each client has their own public GitHub repo as a deploy target only
   - Deploy agent pushes `sites/[slug]/site/` out to the client repo,
     does not work in it directly
   - Keeps iteration cheap; rebuilding a client site is trivial
