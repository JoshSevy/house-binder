# Contributing to House Binder

Start with the [Binder Build Plan](docs/product/binder-build-plan.md). Open an issue when a change needs a decision, spans several files, or should be picked up later. A small typo or link fix can go straight to a pull request.

## Choose a pull request template

The default template works for general changes. Copy a focused template into the PR body or select it with GitHub's `template` query parameter on the compare page.

| Change | Template |
|--------|----------|
| Binder content, playbook, or property record | [Binder content](.github/PULL_REQUEST_TEMPLATE/binder-content.md) |
| Domain model, workflow, or prototype | [PropertyOps](.github/PULL_REQUEST_TEMPLATE/propertyops.md) |

For example, append `?template=binder-content.md` to a compare URL that has no query string.

## Preview and verify

Run setup once from the repository root, then start the local site. See the [README](README.md#website) for prerequisites.

```sh
npm run setup
npm run serve
```

If the default port is busy, run `npm run serve -- --dev-addr 127.0.0.1:8765`.

Before opening a PR, run the relevant checks and record the results in the PR body.

```sh
npm run lint
npm run build -- --strict
```

For content changes, open the affected pages and check their links. For prototypes, walk through the changed interactions and verify outputs with sample data. Follow the [Data Templates](docs/product/data-templates.md) for durable records. Keep addresses, access details, serial numbers, and private receipts out of content intended for publication.
