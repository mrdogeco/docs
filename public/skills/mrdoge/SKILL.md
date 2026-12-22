---
name: mrdoge
description: Build with the Mr. Doge SDK for sports data. Use when the user wants live scores, matches, odds, AI predictions or live bet tracking, or mentions Mr. Doge, @mrdoge/node, @mrdoge/client or @mrdoge/react.
---

# Mr. Doge SDK

Typed SDK for live sports data: matches, live scores and stats, odds, AI
recommendations, and live won/lost tracking for bets. Full docs index for
agents: https://www.mrdoge.co/llms.txt. Any docs page is available as markdown
at `https://www.mrdoge.co/raw/<page>` (for example `/raw/quickstart`,
`/raw/reference/live-tracking`).

## Packages

| Runtime | Package | Auth |
|---|---|---|
| Node servers, scripts, bots | `@mrdoge/node` | `apiKey` (`sk_live_...`) |
| Browsers, React Native | `@mrdoge/client` | `authEndpoint`: your server mints short-lived tokens |
| React | `@mrdoge/react` | hooks over `@mrdoge/client` (`useLiveMatch`, `useOdds`, `useSelection`) |
| Edge / serverless, no socket | `@mrdoge/http` | `apiKey` |

The API key never goes to a browser. Read it from `MRDOGE_API_KEY`. In a
browser app, add a server route that calls `mrdoge.tokens.create()` and
point `@mrdoge/client` at it with `authEndpoint`. Keys:
https://dashboard.mrdoge.co/keys (every plan starts with a 7-day trial).

## Core calls

```ts
import { MrDoge } from "@mrdoge/node"

const mrdoge = new MrDoge({ apiKey: process.env.MRDOGE_API_KEY! })

// Lists (keyset pagination; listAll walks every page)
const { data } = await mrdoge.matches.list({ sports: ["soccer"], status: ["live"], limit: 20 })
const match = await mrdoge.matches.get({ id })

// Live: snapshot now, then pushes. Replace your copy on each push, don't merge.
const live = await mrdoge.matches.subscribeLive({ sports: ["soccer"] })
live.snapshot
live.on("match.upd", (m) => {})
live.on("match.del", ({ id }) => {})

// Odds and AI picks (Business tier)
const markets = await mrdoge.odds.list({ matchId })
const { data: picks } = await mrdoge.ai.recommendations.list({ minEdge: 0.05 })

await live.cancel()
await mrdoge.close()
```

Scores are `match.stats.homeScore` / `awayScore`. `match.stats` is a union
on `stats.sport`: narrow with `if (match.stats?.sport === "soccer")` before
reading sport-specific fields (corners, cards, `cardPoints`). The clock is
`match.stats.clock` (`display` is ready to render, e.g. `"67'"`, `"HT"`).

## Typed markets and live bet tracking (soccer)

```ts
import { marketsByName, progressAt } from "@mrdoge/node"

const m = marketsByName(await mrdoge.odds.list({ matchId }))
m.totalGoals?.lines // { side: "over" | "under", point: 2.5, price: 1.85 }
m.btts?.lines // side: "yes" | "no"

// Live won/lost for any bets, pushed as the match moves (Business tier)
const sub = await mrdoge.selections.subscribe({
  selections: [{ matchId, market: "totalGoals", side: "under", point: 2.5 }],
})
sub.on("selection.upd", ({ index, evaluation }) => {
  // evaluation: { state: "won" | "lost" | "push" | null, trend, progress, count? }
  // render progressAt(evaluation) as the fill: it moves with the clock between pushes
})
```

Catalog names: `matchResult`, `doubleChance`, `totalGoals`, `btts`,
`firstHalfResult`, `firstHalfTotalGoals`, `totalCorners`,
`firstHalfTotalCorners`, `totalYellowCards`, `totalCardPoints`. Every AI
recommendation carries `recommendation.selection`, ready for
`selections.subscribe`.

## Pitfalls

- `forbidden` errors mean the method needs a higher tier: `odds.*`,
  `ai.recommendations.*`, `matches.subscribe` and `selections.subscribe`
  are Business; `matches.subscribeLive` / `getLive` / `trending` need
  Growth. Tell the user instead of retrying.
- Some markets use a different sysname before kickoff
  (`SOCCER_MATCH_RESULT_PRELIVE` vs `SOCCER_MATCH_RESULT`). Prefer
  `market.name` from the catalog, which covers both.
- `recommendation.outcome` is display text in the requested language. Never
  parse it; use `selection` (or `marketSysname` + `outcomeCode`).
- A match reports `status: "completed"` as soon as it ends, then stays in
  live subscriptions a few minutes for late stats before `match.del`.
- Pass `locale` (`"en"`, `"pt-BR"`, `"es"`) to localize team, market and
  outcome names.
- Errors are typed classes (`UnauthorizedError`, `ForbiddenError`,
  `RateLimitError` with `retryAfterMs`, `TimeoutError`). Every method takes
  `{ signal }` for cancellation.
