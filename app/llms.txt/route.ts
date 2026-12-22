import { source } from "@/lib/source"
import { blogSource } from "@/lib/blog-source"
import { absoluteUrl, siteMetadata } from "@/lib/seo"

// The llms.txt convention (llmstxt.org): a curated index linking out to
// the real docs, not a full content dump — same source.getPages() call
// app/sitemap.ts already uses, just grouped and formatted as markdown
// links instead of a sitemap entry.
function toLink(page: { url: string; data: { title: string; description?: string } }): string {
  const description = page.data.description ? `: ${page.data.description}` : ""
  return `- [${page.data.title}](${absoluteUrl(page.url)})${description}`
}

export function GET() {
  const pages = source.getPages()
  const uiPages = pages.filter((page) => page.url.startsWith("/docs/ui"))
  const sdkPages = pages.filter((page) => !page.url.startsWith("/docs/ui"))

  const body = `# ${siteMetadata.name}

> Real-time sports odds, live match data, and AI-powered predictions via a typed SDK with native WebSocket support.

## For agents

- [Mr. Doge skill](${absoluteUrl("/skills/mrdoge/SKILL.md")}): SKILL.md for Claude Code: packages, auth, core calls, typed markets, live tracking, pitfalls.
- Any docs page as markdown: ${absoluteUrl("/raw/<page>")} (e.g. ${absoluteUrl("/raw/quickstart")}).

## SDK Docs

${sdkPages.map(toLink).join("\n")}

## UI Components (mrdoge-ui)

> Not an npm package. mrdoge-ui is a shadcn/ui-compatible registry:
> components are copy-paste source code, installed one at a time with
> \`npx shadcn@latest add https://www.mrdoge.co/r/<component>.json\`. Browse
> the full list, live previews, and props at ${absoluteUrl("/ui")}.

${uiPages.map(toLink).join("\n")}

## Comparisons

- [Compare sports data and odds APIs](${absoluteUrl("/compare")}): Mr. Doge vs The Odds API, SportsDataIO, OpticOdds and OddsJam.

## Blog

${blogSource.getPages().map(toLink).join("\n")}
`

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
