import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { PhoneMockup } from "./phone-mockup"
import { pillClass } from "./pill"

// Same screenshot + phone-mockup treatment as mrdoge-ai's own landing page
// (components/marketing/app-showcase.tsx): proof that this is a real,
// shipping app running on the SDK, not a mockup. Copy is reframed for a
// developer audience (no App/Play Store buttons, those belong on
// mrdoge.ai, not here) and links out to the app itself instead.
export function SdkAppShowcase() {
  return (
    <section className="relative mx-auto w-full max-w-5xl px-6 py-16">
      <div className="flex flex-col gap-3 text-center">
        <span className="text-sm font-medium tracking-wide text-muted-foreground uppercase">
          A live showcase
        </span>
        <h2 className="text-3xl font-semibold tracking-tight">
          The official Mr. Doge App
        </h2>
        <p className="mx-auto max-w-2xl text-muted-foreground">
          Mr. Doge, with live scores, odds, and AI picks for millions of matches,
          runs on the exact same SDK you&apos;d install today.
        </p>
      </div>

      {/* The whole phone, its own shadow only: the screenshot is the same 9:19.5 as the frame. */}
      <PhoneMockup className="mx-auto mt-14 w-[min(320px,78vw)]">
        <Image
          src="/assets/mrdoge-app-match.png"
          alt="Mr. Doge app: a match's AI predictions, the Mr. Doge pick and recommendations, both won"
          fill
          sizes="(max-width: 768px) 78vw, 320px"
          className="object-cover"
        />
      </PhoneMockup>

      <div className="mt-10 flex justify-center">
        <Link href="https://mrdoge.ai" target="_blank" rel="noopener noreferrer" className={pillClass("default", "group")}>
          Try the app
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  )
}
