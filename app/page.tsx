import type { Metadata } from "next"
import { HomeLayout } from "fumadocs-ui/layouts/home"
import { baseOptions } from "@/lib/layout.shared"
import { buildMetadata } from "@/lib/seo"
import { fetchShowcaseMatches } from "@/lib/mrdoge-server"
import { SHOWCASE_MATCH_IDS } from "@/components/docs/sample-data"
import { SdkHero } from "@/components/marketing/sdk-hero"
import { SdkFeatures } from "@/components/marketing/sdk-features"
import { SdkQuickstart } from "@/components/marketing/sdk-quickstart"
import { SdkPricing } from "@/components/marketing/sdk-pricing"
import { SdkAppShowcase } from "@/components/marketing/sdk-app-showcase"
import { SdkComponentsTeaser } from "@/components/marketing/sdk-components-teaser"
import { SdkCta } from "@/components/marketing/sdk-cta"
import { Footer } from "@/components/marketing/footer"

export const metadata: Metadata = buildMetadata({
  title: "Mr. Doge | Sports Data and Live Odds API with AI Predictions",
  description:
    "Sports data API with live odds, live scores and AI predictions. Typed SDK with WebSocket streaming; build with Claude Code, Codex or Cursor. 7-day free trial.",
  path: "/",
})

// Same build-time showcase fetch as /ui (see lib/mrdoge-server.ts). This
// route has no dynamic APIs either, so it stays statically rendered.
export default async function Home() {
  const showcases = await fetchShowcaseMatches(SHOWCASE_MATCH_IDS)

  return (
    <HomeLayout {...baseOptions()}>
      <SdkHero />
      <SdkFeatures />
      <SdkQuickstart />
      <SdkPricing compareHref="/pricing#comparison" />
      <SdkAppShowcase />
      <SdkComponentsTeaser showcases={showcases} />
      <SdkCta />
      <Footer />
    </HomeLayout>
  )
}
