# Work Playbook

[Tiếng Việt](README.vi.md) · **Live site:** [work-playbook.pages.dev](https://work-playbook.pages.dev/) · [Open Hub](https://work-playbook.pages.dev/hub)

**Work Playbook** is a bilingual (Vietnamese & English) open knowledge hub and composable toolkit of frameworks, methods, workflows, interactive labs, and a visual IT domain map—built so anyone can learn, compare approaches, and adapt what fits their work.

## Who this is for

- **Students** who have heard terms like *Agile*, *Waterfall*, or *Big-O* and want plain-language explanations before diving deeper.
- **New graduates** joining a software team and figuring out how work actually moves from idea to release.
- **Non-tech and low-tech collaborators** working alongside engineering teams who want to understand the process without needing to code.
- **Experienced practitioners** looking for a structured, shared reference to compare trade-offs, brush up on fundamentals, or explore adjacent domains.

## Inside the Hub

The web app at [`/hub`](https://work-playbook.pages.dev/hub) brings the repository together into three sibling views and a fast search palette:

- **Catalog** — Browse bilingual entries organized by domain, content type, and reading track. Every entry separates classic **Fundamentals** from the **Modern layer**, connected through one-way `builtOn` links along with explicit *when to use* and *when to avoid* guidance.
- **Labs** — Hands-on interactive simulations and visualizers for core algorithms, data structures, and computing fundamentals so concepts can be explored directly in the browser.
- **Atlas** — An interactive IT Mind Map (`18` balanced domains, `72` open-ended depth horizons from *Foundational* to *Frontier*, and `36` certification references marked with `takeWhen` / `skipWhen` and alternative evidence). Includes `7` role-based Lenses (*All*, *AI & Data*, *Cloud & DevOps*, *Security & Trust*, *Product & UX*, *Hardware & Realtime*, *Enterprise IT*), a Compass highlight, and an **A vs B comparison** modal highlighting shared fundamentals.
- **Command Palette (`Ctrl+K` or `/`)** — Two-column quick search with recent history and multi-token BM25 ranking across entries, labs, and domains.

## Content structure

Entries are grouped into four types (see [`taxonomy.md`](taxonomy.md) for full classification rules and frontmatter schema):

- **Frameworks** — Complete systems with philosophy, roles, stages/events, and artifacts (e.g., SDLC, Agile).
- **Methods** — Specific approaches, used standalone or inside a framework (e.g., Waterfall, Scrum, Kanban, XP, DevOps).
- **Workflows** — Step-by-step processes for a concrete task (e.g., pull request review, bug triage to closure).
- **Artifacts** — Reusable templates, checklists, or specs owned by a parent framework or method (listed in [`ARTIFACTS.md`](ARTIFACTS.md)).

Each method entry follows a consistent structure: background, the problem it solves, core principles, artifacts, when to use / when not to use, a worked example, and known limits—ending with references. Fast-changing topics are marked `status: emerging`.

## Repository layout

```text
work-playbook/
├── content/
│   ├── vi/              # Source Vietnamese entries (frameworks, methods, workflows, artifacts)
│   └── en/              # Matching English entries with the same structure and filenames
├── site/                # Zero-build static web app (index.html, hub.html, ES modules, assets)
├── tools/               # Content validation, bundling, and Firestore sync scripts
├── templates/           # Reusable copy-and-use templates
├── diagrams/            # Shared and method-specific diagrams
├── glossary/            # Bilingual terminology reference
├── taxonomy.md          # Classification rules, folder layout, and frontmatter schema
├── ARTIFACTS.md         # Auto-generated artifact index (do not edit manually)
├── CONTRIBUTING.md      # Contribution guide, language rules, and PR checklist
├── FIREBASE_SETUP.md    # Optional Firebase/Firestore setup and sync instructions
├── firestore.rules      # Public read-only Firestore security rules
├── LICENSE              # MIT License (code & templates)
└── LICENSE-CONTENT      # CC BY-SA 4.0 (written content)
```

## How to read & use locally

- **Online (fastest):** Visit [work-playbook.pages.dev/hub](https://work-playbook.pages.dev/hub).
- **Browse Markdown directly:** Start with [`content/en/frameworks/`](content/en/frameworks/) (or [`content/vi/frameworks/`](content/vi/frameworks/) for the Vietnamese original), then explore `methods/` and `workflows/`.
- **Check templates & terms:** Reusable templates live in [`templates/`](templates/), and shared terminology is in [`glossary/`](glossary/).
- **Run the static site locally:** Because `site/` uses zero-build ES modules, serve it over HTTP with any local static server (e.g., `python -m http.server` inside `site/`) rather than opening HTML files directly via `file://`.

## Contributing

Corrections, translations, practical examples from real work, and new entries are all welcome.

1. Read [`CONTRIBUTING.md`](CONTRIBUTING.md) for writing style, sourcing rules, and the PR checklist.
2. Check [`taxonomy.md`](taxonomy.md) before placing a new entry or artifact.
3. Update the Vietnamese source in `content/vi/` first, and mirror changes in `content/en/` (or open an issue noting the translation gap).

## Licenses

- **Written content:** [CC BY-SA 4.0](LICENSE-CONTENT) — share and adapt freely with attribution under the same license.
- **Code & templates:** [MIT License](LICENSE).
- All entries include a **References** section at the end and are written in original wording.