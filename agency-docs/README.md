# Client folder template

Copy this entire folder for every new client and rename it to the client's name (kebab-case, e.g. `acme-sports-gloves`).

## Step 1 — drop client materials
Place everything the client gave you (logos, product photos, brochures, company info, address, etc.) into `00-inbox/`.

## Step 2 — invoke the CEO
Tell the CEO agent: *"New client: <client-name>. Start the project."* The CEO will read `00-inbox/`, write its plan, and dispatch sub-agents in order.

## Folders (created automatically as agents run)
- `00-inbox/` — raw client materials + CEO research/plan
- `01-intake/` — structured client brief
- `02-research/` — industry, competitor, audience, keywords
- `03-strategy/` — sitemap, page specs, tech decision
- `04-design/` — design system, wireframes
- `05-copy/` — all website copy
- `06-seo/` — SEO sheets, schema, performance budget
- `07-build/` — the actual code
- `08-qa/` — QA report and defects
- `09-deployment/` — live URL and handover docs
- `project-state.json` — single source of truth for pipeline status
- `DELIVERY.md` — final summary written by the CEO at the end
