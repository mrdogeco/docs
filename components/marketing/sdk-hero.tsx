import Link from "next/link"

import { Button } from "@/components/ui/button"
import { bungee } from "@/lib/fonts"
import { cn } from "@/lib/utils"
import { GithubStarButton } from "./github-star-button"
import { AgentActions } from "./agent-actions"
import { AgentTerminal } from "./agent-terminal"
import Grainient from "./grainient"

// Same font treatment as mrdoge.ai/developers' hero title: Bungee
// display font, uppercase, tight leading.
const TITLE_CLASSNAME = cn(bungee.className, "uppercase leading-[0.88] tracking-tight")

// Full-bleed hero: the fluid blob background fills the whole section,
// with the title, the agent quickstart (open in Claude Code / copy the
// prompt) and a scripted agent session building with the SDK.
export function SdkHero() {
  return (
    <>
      <section className="relative overflow-hidden pt-15.5">
        <Grainient
          color1="#FAAF45"
          color2="#EC4899"
          color3="#FADFAD"
          timeSpeed={0.25}
          colorBalance={0}
          warpStrength={1}
          warpFrequency={5}
          warpSpeed={2}
          warpAmplitude={50}
          blendAngle={0}
          blendSoftness={0.05}
          rotationAmount={500}
          noiseScale={2}
          grainAmount={0.1}
          grainScale={2}
          grainAnimated={false}
          contrast={1.5}
          gamma={1}
          saturation={1}
          centerX={0}
          centerY={0}
          zoom={0.9}
          className="hidden dark:block"
        />

        <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-3 pt-16 pb-20 text-center sm:px-6 sm:pt-20 sm:pb-24">
          <h1 className={cn("text-balance text-4xl font-bold tracking-tight text-black sm:text-6xl", TITLE_CLASSNAME)}>
            The <span className="text-[#EC4899] dark:text-[#FFFFFF] drop-shadow-xs drop-shadow-black/50">odds</span> in
            <br />
            your favor
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-balance text-lg leading-relaxed text-black/80">
            Build sports apps with your AI agent. Live odds, scores and AI predictions, typed end to end.
          </p>

          <AgentActions tone="light" className="mt-8" />

          {/* Phones: edge to edge, square corners (the section's px-3 is cancelled out). */}
          <AgentTerminal className="-mx-3 mt-10 w-auto max-w-3xl self-stretch rounded-none border-x-0 sm:mx-0 sm:w-full sm:self-center sm:rounded-xl sm:border-x" />

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild variant="ghost" className="rounded-full text-black hover:bg-black/5">
              <Link href="/docs">Read the docs</Link>
            </Button>
            <GithubStarButton />
          </div>
        </div>
      </section>
    </>
  )
}
