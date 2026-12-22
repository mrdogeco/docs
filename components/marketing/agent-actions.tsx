"use client"

import { useState } from "react"
import { Check, Copy, SquareTerminal } from "lucide-react"
import { cn } from "@/lib/utils"
import { AGENT_PROMPT, SKILL_INSTALL_COMMAND, claudeCodeDeepLink } from "@/lib/agent-prompt"

/** Copies `text`, with the same check-icon feedback as the install command. */
export function useCopy(text: string): [boolean, () => void] {
  const [copied, setCopied] = useState(false)
  return [
    copied,
    () => {
      navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    },
  ]
}

/**
 * The agent quickstart's two ways in: open Claude Code with the prompt
 * filled in, or copy the prompt into any agent. `tone="light"` is for the
 * hero's colored background.
 */
export function AgentActions({ tone = "default", className }: { tone?: "default" | "light"; className?: string }) {
  const [copied, copy] = useCopy(AGENT_PROMPT)
  const light = tone === "light"

  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <a
          href={claudeCodeDeepLink()}
          className={cn(
            "inline-flex h-11 items-center gap-2 rounded-full px-6 text-sm font-medium shadow-lg transition-colors",
            light ? "bg-black text-white hover:bg-black/90" : "bg-foreground text-background hover:bg-foreground/90",
          )}
        >
          <SquareTerminal className="size-4" />
          Open in Claude Code
        </a>
        <button
          type="button"
          onClick={copy}
          className={cn(
            "inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border px-6 text-sm font-medium transition-colors",
            light
              ? "border-black/15 bg-white/70 text-black backdrop-blur hover:bg-white/90"
              : "bg-muted text-foreground hover:bg-muted/70",
          )}
        >
          {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
          {copied ? "Copied" : "Copy prompt"}
        </button>
      </div>
      <p className={cn("text-xs", light ? "text-black/60" : "text-muted-foreground")}>
        Works with Claude Code, Codex and Cursor. No Claude Code? Copy the prompt into any agent.
      </p>
    </div>
  )
}

/** The agent prompt as a copyable block (the hero's buttons copy the same text). */
export function PromptBlock() {
  const [copied, copy] = useCopy(AGENT_PROMPT)
  return (
    <div className="relative rounded-xl border bg-muted/50 p-5 pr-12 text-left text-sm leading-relaxed whitespace-pre-wrap text-foreground/90">
      {AGENT_PROMPT}
      <button
        type="button"
        onClick={copy}
        aria-label="Copy prompt"
        className="absolute top-3 right-3 cursor-pointer rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
      </button>
    </div>
  )
}

/** Installs the Mr. Doge skill so the agent knows the SDK beyond the first prompt. */
export function SkillCommand() {
  const [copied, copy] = useCopy(SKILL_INSTALL_COMMAND)
  return (
    <button
      type="button"
      onClick={copy}
      className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg border bg-muted px-4 py-2.5 text-left font-mono text-xs text-foreground/90 transition-colors hover:bg-muted/70"
    >
      <span className="truncate">
        <span className="text-muted-foreground">$</span> {SKILL_INSTALL_COMMAND}
      </span>
      {copied ? <Check className="size-3.5 shrink-0" /> : <Copy className="size-3.5 shrink-0 text-muted-foreground" />}
    </button>
  )
}
