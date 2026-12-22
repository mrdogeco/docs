import type { Metadata } from "next"
import Link from "next/link"
import { HomeLayout } from "fumadocs-ui/layouts/home"
import { ArrowRight } from "lucide-react"
import { baseOptions } from "@/lib/layout.shared"
import { buildMetadata } from "@/lib/seo"
import { COMPETITORS } from "@/lib/compare"
import { Footer } from "@/components/marketing/footer"

export const metadata: Metadata = buildMetadata({
  title: "Compare Sports Data and Odds APIs",
  description:
    "How Mr. Doge compares with The Odds API, SportsDataIO, OpticOdds and OddsJam: live scores, odds, AI predictions, delivery and pricing, side by side.",
  path: "/compare",
})

/** Index of the "Mr. Doge vs X" pages. */
export default function CompareIndexPage() {
  return (
    <HomeLayout {...baseOptions()}>
      <section className="mx-auto w-full max-w-4xl px-6 pt-20 pb-16">
        <header className="flex flex-col gap-4 text-center">
          <span className="text-sm font-medium tracking-wide text-muted-foreground uppercase">Compare</span>
          <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Mr. Doge vs other sports data APIs
          </h1>
          <p className="mx-auto max-w-2xl text-balance text-muted-foreground">
            Fair, side-by-side comparisons: what each provider offers, how data is delivered, what it costs, and
            when each one is the better fit.
          </p>
        </header>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {COMPETITORS.map((c) => (
            <Link
              key={c.slug}
              href={`/compare/${c.slug}`}
              className="group flex flex-col gap-2 rounded-2xl border p-6 transition-colors hover:bg-muted/40"
            >
              <span className="text-lg font-semibold">Mr. Doge vs {c.name}</span>
              <span className="text-sm text-muted-foreground">
                {c.name} is {c.tagline}.
              </span>
              <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium">
                {c.name} alternative
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <Footer />
    </HomeLayout>
  )
}
