/**
 * The "build it with your agent" quickstart: one prompt, used by the home
 * hero, the home quickstart section and the AI agents guide, so they never
 * drift apart.
 */

export const AGENT_PROMPT = `Build a small Node.js app with the Mr. Doge SDK (@mrdoge/node) that prints today's live soccer matches and keeps their scores updating in real time.

First read https://www.mrdoge.co/llms.txt and follow the docs it links to. Install @mrdoge/node. Read the API key from the MRDOGE_API_KEY environment variable; if it isn't set, ask me for it (keys: https://dashboard.mrdoge.co/keys, 7-day free trial).

List live matches with matches.list, then subscribe with matches.subscribeLive and print each update. Keep it in one file, then run it.`

/**
 * Opens Claude Code in a new terminal with the prompt filled in (the user
 * presses Enter; the link runs nothing). Needs Claude Code to have been
 * used once on the machine, which registers the `claude-cli://` handler.
 */
export function claudeCodeDeepLink(prompt: string = AGENT_PROMPT): string {
  return `claude-cli://open?q=${encodeURIComponent(prompt)}`
}

export const SKILL_URL = "https://www.mrdoge.co/skills/mrdoge/SKILL.md"

/** Installs the Mr. Doge skill into the current project (Claude Code reads `.claude/skills`). */
export const SKILL_INSTALL_COMMAND = `mkdir -p .claude/skills/mrdoge && curl -fsSL ${SKILL_URL} -o .claude/skills/mrdoge/SKILL.md`
