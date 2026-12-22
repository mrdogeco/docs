import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { HomeLayout } from "fumadocs-ui/layouts/home"
import { Check } from "lucide-react"
import { baseOptions } from "@/lib/layout.shared"
import { buildMetadata, absoluteUrl } from "@/lib/seo"
import { CHECKED_ON, COMPETITORS, MRDOGE_HIGHLIGHTS, getCompetitor } from "@/lib/compare"
import { AgentActions } from "@/components/marketing/agent-actions"
import { JsonLd } from "@/components/json-ld"
import { Footer } from "@/components/marketing/footer"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return COMPETITORS.map((c) => ({ slug: c.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const competitor = getCompetitor((await params).slug)
  if (!competitor) return {}
  return buildMetadata({
    title: `${competitor.name} Alternative: Mr. Doge vs ${competitor.name}`,
    description: competitor.description,
    path: `/compare/${competitor.slug}`,
  })
}

/** A "Mr. Doge vs X" page: a fair side-by-side, who each one fits, and how to start. */
export default async function ComparePage({ params }: Props) {
  const competitor = getCompetitor((await params).slug)
  if (!competitor) notFound()
  const c = competitor!

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Mr. Doge", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Compare", item: absoluteUrl("/compare") },
      { "@type": "ListItem", position: 3, name: `${c.name} alternative`, item: absoluteUrl(`/compare/${c.slug}`) },
    ],
  }

  return (
    <HomeLayout {...baseOptions()}>
      <JsonLd data={breadcrumbs} />
      <article className="mx-auto w-full max-w-4xl px-6 pt-20 pb-16">
        <header className="flex flex-col gap-4 text-center">
          <Link href="/compare" className="text-sm font-medium tracking-wide text-muted-foreground uppercase hover:text-foreground">
            Compare
          </Link>
          <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            {c.name} alternative: Mr. Doge vs {c.name}
          </h1>
          <p className="mx-auto max-w-2xl text-balance text-muted-foreground">
            {c.name} is {c.tagline}. Mr. Doge is a sports data API with live scores, odds and AI predictions in one
            typed SDK, streamed over WebSocket. Here&apos;s how they differ, and when each one is the better fit.
          </p>
        </header>

        <div className="mt-12 overflow-x-auto rounded-2xl border">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="border-b bg-muted/40 text-left">
                <th scope="col" className="w-1/5 p-4 font-medium text-muted-foreground" />
                <th scope="col" className="p-4 font-semibold">Mr. Doge</th>
                <th scope="col" className="p-4 font-semibold">{c.name}</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {c.rows.map((row) => (
                <tr key={row.feature} className="align-top">
                  <th scope="row" className="p-4 text-left font-medium text-muted-foreground">
                    {row.feature}
                  </th>
                  <td className="p-4 text-foreground">{row.mrdoge}</td>
                  <td className="p-4 text-foreground/80">{row.them}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          {c.name} details from{" "}
          {c.sources.map((s, i) => (
            <span key={s.url}>
              {i > 0 && ", "}
              <a href={s.url} rel="nofollow noopener" target="_blank" className="underline underline-offset-2">
                {s.label}
              </a>
            </span>
          ))}
          , checked {CHECKED_ON}. Plans and features change: check their site for the current details.
        </p>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          <section className="rounded-2xl border p-6">
            <h2 className="text-lg font-semibold">Choose {c.name} if</h2>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
              {c.chooseThem.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section className="rounded-2xl border border-[#EC4899]/30 bg-[#EC4899]/[0.03] p-6">
            <h2 className="text-lg font-semibold">Choose Mr. Doge if</h2>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-muted-foreground">
              {c.chooseUs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-14">
          <h2 className="text-2xl font-semibold tracking-tight">What you get with Mr. Doge</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {MRDOGE_HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm">
                <Check className="mt-0.5 size-4 shrink-0 text-[#EC4899]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16 flex flex-col items-center gap-5 rounded-2xl border bg-muted/30 px-6 py-10 text-center">
          <h2 className="text-2xl font-semibold tracking-tight">Try it in a minute</h2>
          <p className="max-w-xl text-muted-foreground">
            Hand one prompt to your AI agent, or read the quickstart. Every plan starts with a 7-day free trial.
          </p>
          <AgentActions />
          <div className="flex gap-4 text-sm font-medium">
            <Link href="/docs/quickstart" className="underline underline-offset-4 hover:no-underline">
              Quickstart
            </Link>
            <Link href="/pricing" className="underline underline-offset-4 hover:no-underline">
              Pricing
            </Link>
          </div>
        </section>
      </article>
      <Footer />
    </HomeLayout>
  )
}
