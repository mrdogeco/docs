<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/assets/mrdoge-logo-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="public/assets/mrdoge-logo-light.svg">
    <img src="public/assets/mrdoge-logo-light.svg" alt="Mr. Doge" width="240" />
  </picture>
</p>

<p align="center">
  The source of mrdoge.co: the Mr. Doge SDK docs, mrdoge-ui (open-source components for sports apps), and the site's product and company pages.
</p>

<p align="center">
  <a href="https://www.mrdoge.co">mrdoge.co</a> •
  <a href="https://www.mrdoge.co/docs">SDK docs</a> •
  <a href="https://www.mrdoge.co/ui">Components</a> •
  <a href="https://github.com/mrdogeco/sdk">SDK source</a> •
  <a href="https://x.com/mrdogeapp">@mrdogeapp</a>
</p>

## What's in this repo

| Part | Served at | Source |
|------|-----------|--------|
| SDK docs: quickstart, guides, API reference, changelog | [mrdoge.co/docs](https://www.mrdoge.co/docs) | `content/docs/(sdk)/` |
| mrdoge-ui: components, hooks, blocks, adapters | [mrdoge.co/ui](https://www.mrdoge.co/ui) | `content/docs/ui/`, `registry/mrdoge-ui/` |
| Product and company pages: home, pricing, comparisons, about, FAQs | [mrdoge.co](https://www.mrdoge.co) | `app/` |
| Blog and legal pages | [mrdoge.co/blog](https://www.mrdoge.co/blog) | `content/blog/`, `content/legal/` |
| For AI agents: `llms.txt`, raw Markdown per page, a Claude skill | [mrdoge.co/llms.txt](https://www.mrdoge.co/llms.txt) | `app/llms.txt/`, `app/raw/`, `public/skills/` |

The SDK packages themselves (`@mrdoge/node`, `@mrdoge/client`,
`@mrdoge/react`, `@mrdoge/protocol`) live in
[mrdogeco/sdk](https://github.com/mrdogeco/sdk). The developer dashboard
(sign-in, billing, API keys) runs at dashboard.mrdoge.co and is not part
of this repo.

## mrdoge-ui

A free, open-source component library for sports apps (match cards, odds
selectors, bet slips, stats and more), distributed as source code through
a shadcn/ui-compatible registry. Components take plain props, with no
dependency on any particular data provider. Hooks are the one exception:
an opinionated integration with the Mr. Doge SDK, for anyone who wants
live data working without wiring their own.

Requires a project with Tailwind CSS and the shadcn/ui CLI configured
(`npx shadcn@latest init`). Then:

```bash
npx shadcn@latest add https://www.mrdoge.co/r/match-card.json
```

[mrdoge.co/ui](https://www.mrdoge.co/ui) has the full list, live
previews, props and install commands for every component, hook and
adapter.

## Development

```bash
pnpm install
pnpm dev       # localhost:3001
pnpm build     # production build
pnpm test      # unit tests (Vitest)
```

Docs pages are MDX under `content/`; the site is Next.js with Fumadocs.
Registry JSON (served from `public/r/`) is generated from `registry.json`
with `pnpm dlx shadcn@latest build`: run it after adding or editing a
component so the built output stays in sync. The project layout is in
[CONTRIBUTING.md](./CONTRIBUTING.md).

## Contributing

Bug reports and pull requests are welcome, for the docs as well as the
components. See [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

MIT. See [LICENSE](./LICENSE).
