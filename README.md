# House Binder

Property management and maintenance documentation for our home.

This repository serves as a central source of truth for:

- Lawn care
- Irrigation
- Landscaping projects
- Home maintenance
- Equipment records
- Seasonal schedules
- Application logs

## Goals

- Document what works and what does not.
- Track changes over time.
- Maintain repeatable maintenance procedures.
- Store product recipes and application schedules.
- Provide future reference for projects and repairs.

## Website

Published via GitHub Pages using MkDocs.

Install Node.js with npm and Python 3 with pip and venv. Then run these commands from the repository root.

```sh
npm run setup
npm run serve
```

Setup installs the documentation dependencies into `.venv`. Run it on a fresh checkout or after `requirements.txt` changes. The npm commands use the local environment directly.

Open the local URL printed by MkDocs. See the [contribution guide](CONTRIBUTING.md#preview-and-verify) for build and lint checks.

## Major Sections

- Lawn
- Irrigation
- Landscaping
- Maintenance Logs
- Home Systems

## Product Roadmap

1. Website / binder: structure, navigation, search, and durable content model (templates + Ids) — **V0 in progress in this repo**.
2. Shared data model: domain records for assets, projects, tasks, logs, vendors, products, and reminders — **documented under `docs/product/`**.
3. Applications: web, native iOS/Android, and other clients as adapters over the same domain — **after V0 exit criteria**; frameworks intentionally undecided.

See [docs/product/roadmap.md](docs/product/roadmap.md) and [docs/product/architecture/content-platform.md](docs/product/architecture/content-platform.md).

## Contributing

See the [Binder Build Plan](docs/product/binder-build-plan.md) for current priorities and the [contribution guide](CONTRIBUTING.md) for issue templates, pull requests, and local checks.
