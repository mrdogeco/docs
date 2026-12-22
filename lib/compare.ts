/**
 * "Mr. Doge vs X" pages (/compare/<slug>). Every statement about a
 * competitor comes from their own public pages (linked in `sources`) and
 * is dated by CHECKED_ON: prices and features change, so re-check before
 * editing. Where we couldn't verify something, the page says so instead
 * of guessing. Mr. Doge's own odds come from a single feed, and each page
 * says plainly when the other provider is the better fit.
 */

export const CHECKED_ON = "December 2026"

export type CompareRow = { feature: string; mrdoge: string; them: string }

export type Competitor = {
  slug: string
  name: string
  /** One line: what they are, in neutral terms. */
  tagline: string
  description: string
  rows: CompareRow[]
  chooseThem: string[]
  chooseUs: string[]
  sources: { label: string; url: string }[]
}

const MRDOGE_PRICE = "Public: $29.90, $59.90 or $199.90 a month, 7-day free trial on every plan"

export const COMPETITORS: Competitor[] = [
  {
    slug: "the-odds-api-alternative",
    name: "The Odds API",
    tagline: "an odds aggregation API covering 100+ bookmakers",
    description:
      "Comparing Mr. Doge with The Odds API: live scores, odds, AI predictions and a typed WebSocket SDK in one product, versus odds from 100+ bookmakers over HTTP.",
    rows: [
      { feature: "Odds", mrdoge: "Live and pre-match odds from a single feed", them: "Odds from 100+ bookmakers (US, UK, EU, Australia)" },
      { feature: "Live scores and match stats", mrdoge: "Live scores, clock, corners, cards and more, pushed over WebSocket", them: "Separate Scores & Results API" },
      { feature: "Delivery", mrdoge: "WebSocket streaming plus HTTP", them: "HTTP requests returning JSON (no streaming described)" },
      { feature: "AI predictions", mrdoge: "AI picks with reasoning, confidence and edge, results tracked in public", them: "Not offered" },
      { feature: "Live bet tracking", mrdoge: "Won / lost / progress for any bet, pushed live (selections.subscribe)", them: "Not offered" },
      { feature: "SDK", mrdoge: "Typed SDKs for Node, browsers, React and React Native", them: "Code samples (cURL, Python, Node), Excel and Google Sheets add-ons" },
      { feature: "Historical odds", mrdoge: "Not offered", them: "Paid plans, from June 2020" },
      { feature: "Pricing", mrdoge: MRDOGE_PRICE, them: "Free tier (500 credits a month), paid plans from $30 to $249 a month" },
    ],
    chooseThem: [
      "You need prices from many bookmakers side by side (line shopping, odds comparison sites).",
      "You need historical odds snapshots.",
      "A free tier matters more than live streaming.",
    ],
    chooseUs: [
      "You want live scores, stats and odds in one place, streamed over WebSocket instead of polled.",
      "You want AI predictions with reasoning, and live won / lost tracking for bets.",
      "You want a typed SDK, ready-made UI components, and docs your AI agent can build from.",
    ],
    sources: [{ label: "the-odds-api.com", url: "https://the-odds-api.com/" }],
  },
  {
    slug: "sportsdataio-alternative",
    name: "SportsDataIO",
    tagline: "an enterprise sports data provider (scores, stats, odds, fantasy)",
    description:
      "Comparing Mr. Doge with SportsDataIO: a self-serve sports data and odds API with AI predictions and public pricing, versus an enterprise data provider sold through sales.",
    rows: [
      { feature: "Coverage", mrdoge: "Soccer in depth, plus basketball, tennis, ice hockey, volleyball, handball and more", them: "1,700+ competitions across 75+ sports, deep US league coverage" },
      { feature: "Data depth", mrdoge: "Live scores, stats, timelines, odds and AI predictions", them: "Scores, injuries, lineups, depth charts, fantasy projections, odds, news and images" },
      { feature: "Delivery", mrdoge: "WebSocket streaming plus HTTP, typed SDKs", them: "Real-time API (delivery details on their docs)" },
      { feature: "AI predictions", mrdoge: "AI picks with reasoning, confidence and edge, results tracked in public", them: "Fantasy projections and predictive insights" },
      { feature: "Live bet tracking", mrdoge: "Won / lost / progress for any bet, pushed live", them: "Not listed" },
      { feature: "Getting started", mrdoge: "Sign up and get a key in minutes, 7-day trial", them: "Free trial; commercial deployments go through sales" },
      { feature: "Pricing", mrdoge: MRDOGE_PRICE, them: "Not listed on their homepage (see their pricing page or sales)" },
    ],
    chooseThem: [
      "You need deep US league data: injuries, lineups, depth charts, fantasy salaries and projections.",
      "You need 75+ sports, news and images from one enterprise provider.",
      "You're an operator or media company with an enterprise budget and contract.",
    ],
    chooseUs: [
      "You want to start today with a public price and a trial, no sales call.",
      "You want live scores, odds and AI predictions streamed over WebSocket through a typed SDK.",
      "You're building a betting, predictions or scores app and want ready-made UI components.",
    ],
    sources: [{ label: "sportsdata.io", url: "https://sportsdata.io/" }],
  },
  {
    slug: "opticodds-alternative",
    name: "OpticOdds",
    tagline: "a real-time odds feed for sportsbooks and traders (200+ sportsbooks)",
    description:
      "Comparing Mr. Doge with OpticOdds: a self-serve odds, live data and AI predictions API with public pricing, versus an enterprise odds feed from 200+ sportsbooks.",
    rows: [
      { feature: "Odds", mrdoge: "Live and pre-match odds from a single feed", them: "Live and pre-match odds from 200+ sportsbooks, including props and alternates" },
      { feature: "Delivery", mrdoge: "WebSocket streaming plus HTTP, typed SDKs", them: "Push, pull and queue feeds with sub-second latency" },
      { feature: "Live scores and match stats", mrdoge: "Live scores, clock, corners, cards and timelines", them: "Focused on odds and trading data" },
      { feature: "AI", mrdoge: "AI picks with reasoning and a public track record, live bet tracking", them: "AI pricing and trading tools (Copilot, Bet Builder), an MCP connector" },
      { feature: "Built for", mrdoge: "Apps, products and indie developers", them: "Sportsbooks, traders, prediction markets, DFS" },
      { feature: "Getting started", mrdoge: "Sign up and get a key in minutes, 7-day trial", them: "Book a demo" },
      { feature: "Pricing", mrdoge: MRDOGE_PRICE, them: "Not listed on their homepage" },
    ],
    chooseThem: [
      "You run a sportsbook or trading desk and need odds from 200+ books with sub-second latency.",
      "You need props, alternates and bet builder pricing across many books.",
      "You have an enterprise budget and want trading tools on top of the feed.",
    ],
    chooseUs: [
      "You're building an app or product, not a trading desk, and want a public price and trial.",
      "You want live scores, stats and odds together, with AI predictions and live bet tracking.",
      "You want a typed SDK, UI components and docs your AI agent can build from.",
    ],
    sources: [{ label: "opticodds.com", url: "https://opticodds.com/" }],
  },
  {
    slug: "oddsjam-alternative",
    name: "OddsJam",
    tagline: "a betting tools company with an odds API for many sportsbooks",
    description:
      "Comparing Mr. Doge with the OddsJam API: a self-serve sports data, odds and AI predictions API with public pricing, versus an odds API sold on request.",
    rows: [
      { feature: "Odds", mrdoge: "Live and pre-match odds from a single feed", them: "Odds from many sportsbooks" },
      { feature: "Getting started", mrdoge: "Sign up and get a key in minutes, 7-day trial", them: "API access appears to be on request" },
      { feature: "Pricing", mrdoge: MRDOGE_PRICE, them: "We couldn't find a public API price list" },
    ],
    chooseThem: [
      "You need odds from many sportsbooks for line shopping or positive-EV tools.",
      "You want their betting tools alongside the data.",
    ],
    chooseUs: [
      "You want to start today with a public price and a 7-day trial.",
      "You want live scores, stats, odds and AI predictions in one typed SDK, streamed over WebSocket.",
      "You want live won / lost tracking for bets and ready-made UI components.",
    ],
    sources: [{ label: "oddsjam.com", url: "https://oddsjam.com/" }],
  },
]

/** What every comparison page lists for Mr. Doge (shared, so the pages agree). */
export const MRDOGE_HIGHLIGHTS = [
  "Live scores, clock and match stats, pushed over WebSocket",
  "Live and pre-match odds, with typed markets (marketsByName)",
  "AI predictions with reasoning, confidence and edge, results tracked in public",
  "Live won / lost tracking for any bet (selections.subscribe)",
  "Typed SDKs for Node, browsers, React and React Native",
  "Open-source UI components for scores, odds and bet slips",
  "Docs built for AI agents: llms.txt, a Claude skill, one-prompt quickstart",
  "Public pricing with a 7-day free trial on every plan",
]

export function getCompetitor(slug: string): Competitor | undefined {
  return COMPETITORS.find((c) => c.slug === slug)
}
