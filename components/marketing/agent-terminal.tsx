"use client"

import { useEffect, useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"

/**
 * The hero's agent session: a scripted terminal where an agent builds a
 * live scoreboard with the SDK. Sample data only, no network. The server
 * renders the finished session (crawlers see the text, nothing jumps);
 * the client replays it and loops. Reduced motion keeps the final frame.
 */

const PROMPT = "build a live soccer scoreboard with mrdoge.co"

type Line =
  | { kind: "step"; label: string; detail: string }
  | { kind: "code"; text: string }
  | { kind: "result"; text: string }

const SCRIPT: Line[] = [
  { kind: "step", label: "Read", detail: "mrdoge.co/llms.txt" },
  { kind: "step", label: "Bash", detail: "npm i @mrdoge/node" },
  { kind: "result", text: "added 3 packages in 2s" },
  { kind: "step", label: "Write", detail: "scoreboard.ts" },
  { kind: "code", text: 'const mrdoge = new MrDoge({ apiKey: process.env.MRDOGE_API_KEY })' },
  { kind: "code", text: 'const live = await mrdoge.matches.subscribeLive({ sports: ["soccer"] })' },
  { kind: "code", text: 'live.on("match.upd", (m) => render(m))' },
  { kind: "step", label: "Bash", detail: "node scoreboard.ts" },
]

type Row = { home: string; away: string; score: [number, number]; minute: number; odds: number }

const START_ROWS: Row[] = [
  { home: "Arsenal", away: "Chelsea", score: [1, 1], minute: 63, odds: 2.1 },
  { home: "Real Madrid", away: "Sevilla", score: [2, 0], minute: 71, odds: 1.22 },
  { home: "Inter", away: "Napoli", score: [0, 0], minute: 38, odds: 2.75 },
]

/** Where the live rows end up on the server and under reduced motion. */
const FINAL_ROWS: Row[] = [
  { home: "Arsenal", away: "Chelsea", score: [2, 1], minute: 67, odds: 1.65 },
  { home: "Real Madrid", away: "Sevilla", score: [2, 0], minute: 75, odds: 1.18 },
  { home: "Inter", away: "Napoli", score: [0, 0], minute: 42, odds: 2.8 },
]

const TYPE_MS = 32
const LINE_MS = 520
const LIVE_TICKS = 9
const TICK_MS = 1100
const LOOP_PAUSE_MS = 2500

type Phase = { typed: number; lines: number; rows: Row[]; showRows: boolean; flash: number | null }

const FINAL: Phase = { typed: PROMPT.length, lines: SCRIPT.length, rows: FINAL_ROWS, showRows: true, flash: null }

/** One tick of the live feed: clocks run, the first match scores on the 4th tick, odds drift. */
function tick(rows: Row[], n: number): { rows: Row[]; flash: number | null } {
  const next = rows.map((row, i) => ({
    ...row,
    minute: row.minute + (n % 2 === 0 ? 1 : 0),
    odds: Math.max(1.05, +(row.odds + (i === 1 ? -0.01 : 0.02 * Math.sin(n + i))).toFixed(2)),
  }))
  if (n === 3) {
    next[0] = { ...next[0]!, score: [2, 1], odds: 1.65 }
    return { rows: next, flash: 0 }
  }
  return { rows: next, flash: null }
}

export function AgentTerminal({ className }: { className?: string }) {
  const reducedMotion = useReducedMotion()
  const [replay, setPhase] = useState<Phase>(FINAL)
  // Reduced motion: always the finished session, whatever the replay was doing.
  const phase = reducedMotion ? FINAL : replay

  useEffect(() => {
    if (reducedMotion) return
    let cancelled = false
    const timers: ReturnType<typeof setTimeout>[] = []
    const at = (ms: number, fn: () => void) => timers.push(setTimeout(() => !cancelled && fn(), ms))

    const play = () => {
      let t = 0
      setPhase({ typed: 0, lines: 0, rows: START_ROWS, showRows: false, flash: null })
      for (let c = 1; c <= PROMPT.length; c++) at((t += TYPE_MS), () => setPhase((p) => ({ ...p, typed: c })))
      t += 300
      for (let l = 1; l <= SCRIPT.length; l++) at((t += LINE_MS), () => setPhase((p) => ({ ...p, lines: l })))
      at((t += LINE_MS), () => setPhase((p) => ({ ...p, showRows: true })))
      let rows = START_ROWS
      for (let n = 0; n < LIVE_TICKS; n++) {
        at((t += TICK_MS), () => {
          const next = tick(rows, n)
          rows = next.rows
          setPhase((p) => ({ ...p, rows: next.rows, flash: next.flash }))
        })
      }
      at((t += LOOP_PAUSE_MS), play)
    }
    // A beat on the finished frame first, then the replay.
    at(1200, play)
    return () => {
      cancelled = true
      timers.forEach(clearTimeout)
    }
  }, [reducedMotion])

  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-xl border border-white/10 bg-[#0d0d10] text-left font-mono text-[11px] leading-relaxed text-white/85 shadow-2xl shadow-black/40 sm:text-[13px]",
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="ml-2 text-white/40">~/scoreboard</span>
      </div>

      {/* Fixed height: the replay never changes the page layout. */}
      <div className="flex h-[26rem] flex-col gap-1 overflow-hidden px-4 pt-6 pb-10 sm:h-[28rem]">
        <p className="whitespace-pre-wrap break-words">
          <span className="text-[#FAAF45]">&gt; </span>
          {PROMPT.slice(0, phase.typed)}
          {phase.typed < PROMPT.length && <span className="ml-px inline-block h-[1.1em] w-[0.5em] translate-y-[0.2em] animate-pulse bg-white/70" />}
        </p>

        {SCRIPT.slice(0, phase.lines).map((line, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
            {line.kind === "step" && (
              <p className="mt-1.5">
                <span className="text-[#4ADE80]">● </span>
                <span className="font-semibold text-white">{line.label}</span>
                <span className="text-white/60">({line.detail})</span>
              </p>
            )}
            {line.kind === "code" && <p className="truncate pl-4 text-white/55">{line.text}</p>}
            {line.kind === "result" && <p className="pl-4 text-white/45">⎿ {line.text}</p>}
          </motion.div>
        ))}

        {phase.showRows && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-3 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2"
          >
            <p className="mb-1 flex items-center gap-1.5 text-[10px] tracking-widest text-[#FF6347] sm:text-[11px]">
              <span className="size-1.5 animate-pulse rounded-full bg-[#FF6347]" /> LIVE
            </p>
            {phase.rows.map((row, i) => (
              <div
                key={row.home}
                className={cn(
                  "grid grid-cols-[1fr_auto_auto] items-center gap-3 rounded px-1 py-0.5 transition-colors duration-700",
                  phase.flash === i && "bg-[#4ADE80]/15",
                )}
              >
                <span className="truncate">
                  {row.home} <span className="font-semibold text-white">{row.score[0]}-{row.score[1]}</span> {row.away}
                </span>
                <span className="text-[#FF6347] tabular-nums">{row.minute}&apos;</span>
                <span className="w-10 text-right text-[#FAAF45] tabular-nums">{row.odds.toFixed(2)}</span>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  )
}
