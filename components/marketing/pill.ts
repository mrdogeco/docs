import { cn } from "@/lib/utils"

/**
 * The marketing page's pill button ("Copy prompt", "Try the app", "Read the
 * docs"...). `light` is for the colored backgrounds (hero, CTA); `dark` is
 * the solid black primary on them.
 */
export function pillClass(tone: "default" | "light" | "dark" = "default", className?: string): string {
  return cn(
    "inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border px-6 text-sm font-medium transition-colors",
    tone === "light" && "border-black/15 bg-white/70 text-black backdrop-blur hover:bg-white/90",
    tone === "dark" && "border-transparent bg-black text-white shadow-lg hover:bg-black/90",
    tone === "default" && "bg-muted text-foreground hover:bg-muted/70",
    className,
  )
}
