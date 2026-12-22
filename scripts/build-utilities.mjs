// Writes src/lib/utilities.css: a definition for every utility-style class the
// demos and docs pages use that Fractalstyler's registry and src/lib/fractalstyler.css
// don't already define (flex, gap-3, w-full, text-fg, space-y-3 …). Values come from
// Fractalstyler's tokens and this project's palette, never raw colours. No Tailwind:
// each class is generated from the rules below. A class no rule covers stops the run.
//
//   node scripts/build-utilities.mjs          write the file
//   node scripts/build-utilities.mjs --check  fail if the file is out of date
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs"
import { join, dirname } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const OUT = join(root, "src/lib/utilities.css")

// ── what is already defined ─────────────────────────────────────────────────
const registry = JSON.parse(
  readFileSync(join(root, "node_modules/@fractaldesign/fractalstyler/registry.json"), "utf8"),
)
const defined = new Set(registry.map((c) => c.class.slice(1)))
for (const m of readFileSync(join(root, "src/lib/fractalstyler.css"), "utf8").matchAll(/\.([a-zA-Z][\w-]*)/g))
  defined.add(m[1])
// The docs site's own stylesheet and the docs kit's scoped <style> blocks.
for (const m of readFileSync(join(root, "src/site/sitestyle.sass"), "utf8").matchAll(/\.([a-zA-Z][\w-]*)/g))
  defined.add(m[1])

// ── which classes are used ──────────────────────────────────────────────────
function files(dir, ext) {
  return readdirSync(join(root, dir), { recursive: true, encoding: "utf8" })
    .filter((f) => ext.test(f))
    .map((f) => join(root, dir, f))
}
const used = new Set()
for (const file of [...files("src/demos", /\.svelte$/), ...files("src/docs", /\.(md|svelte)$/)]) {
  const text = readFileSync(file, "utf8")
  for (const [, css] of text.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g))
    for (const m of css.matchAll(/\.([a-zA-Z][\w-]*)/g)) defined.add(m[1])
  const values = [
    ...[...text.matchAll(/class="([^"]*)"/g)].map((m) => m[1].replace(/\{[^}]*\}/g, " ")),
    // class={…} expressions: the string literals inside them
    ...[...text.matchAll(/class=\{([^}]*)\}/g)].flatMap((m) =>
      [...m[1].matchAll(/["'`]([^"'`]*)["'`]/g)].map((s) => s[1]),
    ),
  ]
  for (const value of values) for (const name of value.split(/\s+/)) if (name) used.add(name)
}

// ── rules ───────────────────────────────────────────────────────────────────
// Fractalstyler's space ladder is 0.25rem steps; named rungs where one exists.
const RUNG = { 1: "xs", 2: "sm", 3: "md", 4: "bs", 6: "lg", 8: "xl", 12: "2xl", 16: "3xl" }
const space = (n) => {
  const v = Number(n)
  if (v === 0) return "0"
  return RUNG[v] ? `var(--space-${RUNG[v]})` : `calc(var(--space-xs) * ${v})`
}
const arbitrary = (v) => v.replace(/_/g, " ")
const size = (v) =>
  v.startsWith("[") ? arbitrary(v.slice(1, -1))
    : v === "full" ? "100%"
    : v === "auto" ? "auto"
    : v === "max" ? "max-content"
    : /^\d+(\.5)?$/.test(v) ? space(v)
    : null
const MAX_W = { xs: "20rem", sm: "24rem", md: "28rem", lg: "32rem", full: "100%" }
const RADIUS = { sm: "var(--radius-xs)", md: "var(--radius-sm)", lg: "var(--radius-md)", xl: "var(--radius-bs)", full: "var(--radius-full)" }
// This project's semantic colour names → Fractalstyler roles (see theme.css).
const COLOR = {
  fg: "var(--text-primary)",
  muted: "var(--text-muted)",
  faint: "var(--text-faint)",
  accent: "var(--theme-color)",
  bg: "var(--bg)",
  surface: "var(--bg-surface)",
  elevated: "var(--bg-panel)",
  line: "var(--border)",
  "line-strong": "var(--border-strong)",
  ring: "var(--ring)",
}
/** A colour, or the colour at an opacity (bg-elevated/60). */
const tint = (name, alpha) => (alpha ? `color-mix(in oklab, ${COLOR[name]} ${alpha}%, transparent)` : COLOR[name])
const PAD = { p: ["padding"], px: ["padding-inline"], py: ["padding-block"], pt: ["padding-top"], pb: ["padding-bottom"], pl: ["padding-left"], pr: ["padding-right"] }
const MARGIN = { m: ["margin"], mx: ["margin-inline"], my: ["margin-block"], mt: ["margin-top"], mb: ["margin-bottom"], ms: ["margin-inline-start"], me: ["margin-inline-end"] }

const STATIC = {
  flex: "display: flex",
  "flex-col": "flex-direction: column",
  "flex-row": "flex-direction: row",
  "flex-wrap": "flex-wrap: wrap",
  "flex-1": "flex: 1 1 0%",
  shrink: "flex-shrink: 1",
  "shrink-0": "flex-shrink: 0",
  "items-center": "align-items: center",
  "items-start": "align-items: flex-start",
  "items-end": "align-items: flex-end",
  "items-stretch": "align-items: stretch",
  "justify-between": "justify-content: space-between",
  "justify-center": "justify-content: center",
  "justify-end": "justify-content: flex-end",
  "min-w-0": "min-width: 0",
  "min-h-0": "min-height: 0",
  "font-normal": "font-weight: 400",
  "font-medium": "font-weight: 500",
  "font-semibold": "font-weight: 600",
  uppercase: "text-transform: uppercase",
  "tracking-wide": "letter-spacing: 0.025em",
  "text-center": "text-align: center",
  "text-left": "text-align: left",
  "align-top": "vertical-align: top",
  "border-collapse": "border-collapse: collapse",
  "cursor-pointer": "cursor: pointer",
  "transition-colors": "transition: color, background-color, border-color calc(var(--speed2, 150ms) * var(--motion-scale, 1))",
  "overflow-x-auto": "overflow-x: auto",
  "overflow-y-auto": "overflow-y: auto",
  "object-cover": "object-fit: cover",
  "origin-left": "transform-origin: left",
  "aspect-square": "aspect-ratio: 1 / 1",
  "list-disc": "list-style-type: disc",
  "shadow-lg": "box-shadow: var(--shadow-lg)",
  hidden: "display: none",
  "border-b": "border-bottom: 1px solid var(--border)",
  "border-t": "border-top: 1px solid var(--border)",
  "border-l": "border-left: 1px solid var(--border)",
  "border-b-0": "border-bottom-width: 0",
  "border-0": "border-width: 0",
  "outline-2": "outline: 2px solid var(--ring)",
  "outline-offset-2": "outline-offset: 2px",
  "outline-ring": "outline-color: var(--ring)",
  "animate-spin": "animation: n-spin 1s linear infinite",
}
// Markers that name a group for group-*/… variants: no declarations of their own.
const MARKER = /^(group|peer)\/[\w-]+$/

/** Declarations for one base utility (no variant prefix), or null. */
function declare(base) {
  if (STATIC[base]) return STATIC[base]
  let m
  if ((m = /^gap-(\d+(?:\.5)?)$/.exec(base))) return `gap: ${space(m[1])}`
  if ((m = /^(px|py|pt|pb|pl|pr|p)-(\d+(?:\.5)?)$/.exec(base))) return PAD[m[1]].map((p) => `${p}: ${space(m[2])}`).join("; ")
  if ((m = /^(mx|my|mt|mb|ms|me|m)-(\d+(?:\.5)?|auto)$/.exec(base)))
    return MARGIN[m[1]].map((p) => `${p}: ${m[2] === "auto" ? "auto" : space(m[2])}`).join("; ")
  if ((m = /^(top|right|bottom|left)-(\d+(?:\.5)?)$/.exec(base))) return `${m[1]}: ${space(m[2])}`
  if ((m = /^inset-(\[.+\])$/.exec(base))) return `inset: ${size(m[1])}`
  if ((m = /^(w|h|size)-(.+)$/.exec(base))) {
    const v = size(m[2])
    if (v === null) return null
    return m[1] === "size" ? `width: ${v}; height: ${v}` : `${m[1] === "w" ? "width" : "height"}: ${v}`
  }
  if ((m = /^(min|max)-(w|h)-(.+)$/.exec(base))) {
    const prop = `${m[1]}-${m[2] === "w" ? "width" : "height"}`
    const v = m[2] === "w" && MAX_W[m[3]] ? MAX_W[m[3]] : size(m[3])
    return v === null ? null : `${prop}: ${v}`
  }
  if ((m = /^basis-(\[.+\])$/.exec(base))) return `flex-basis: ${size(m[1])}`
  if ((m = /^aspect-\[(.+)\]$/.exec(base))) return `aspect-ratio: ${arbitrary(m[1])}`
  if ((m = /^scale-x-\[(.+)\]$/.exec(base))) return `scale: ${arbitrary(m[1])} 1`
  if ((m = /^shadow-\[(.+)\]$/.exec(base))) return `box-shadow: ${arbitrary(m[1]).replace(/--color-([\w-]+)/g, (_, c) => (COLOR[c] ? COLOR[c].slice(4, -1) : `--color-${c}`))}`
  if ((m = /^grid-cols-(\d+)$/.exec(base))) return `grid-template-columns: repeat(${m[1]}, minmax(0, 1fr))`
  if ((m = /^rounded-(\w+)$/.exec(base)) && RADIUS[m[1]]) return `border-radius: ${RADIUS[m[1]]}`
  if ((m = /^text-\[(\d+(?:\.\d+)?(?:px|rem|em))\]$/.exec(base))) return `font-size: ${m[1]}`
  if ((m = /^text-([\w-]+?)(?:\/(\d+))?$/.exec(base)) && COLOR[m[1]]) return `color: ${tint(m[1], m[2])}`
  if ((m = /^bg-([\w-]+?)(?:\/(\d+))?$/.exec(base)) && COLOR[m[1]]) return `background-color: ${tint(m[1], m[2])}`
  if ((m = /^border-([\w-]+?)(?:\/(\d+))?$/.exec(base)) && COLOR[m[1]]) return `border-color: ${tint(m[1], m[2])}`
  if ((m = /^accent-([\w-]+)$/.exec(base)) && COLOR[m[1]]) return `accent-color: ${COLOR[m[1]]}`
  if ((m = /^divide-([\w-]+)$/.exec(base)) && COLOR[m[1]]) return { child: `border-color: ${COLOR[m[1]]}` }
  if ((m = /^divide-(y|x)$/.exec(base)))
    return { child: m[1] === "y" ? "border-top: 1px solid var(--border)" : "border-left: 1px solid var(--border)" }
  if ((m = /^space-(y|x)-(\d+(?:\.5)?)$/.exec(base))) return { child: `margin-${m[1] === "y" ? "top" : "left"}: ${space(m[2])}` }
  return null
}

// CSS.escape for a class name
const escape = (name) => name.replace(/[^a-zA-Z0-9_-]/g, (c) => `\\${c}`)

/** One rule for a used class, or null when no rule covers it. */
function rule(name) {
  let rest = name
  let media = null
  const states = []
  let selector = (sel) => sel
  // variant prefixes, left to right
  for (;;) {
    let m
    if ((m = /^(hover|focus-visible|disabled|last|first):(.+)$/.exec(rest))) {
      states.push({ hover: ":hover", "focus-visible": ":focus-visible", disabled: ":disabled", last: ":last-child", first: ":first-child" }[m[1]])
      rest = m[2]
    } else if ((m = /^sm:(.+)$/.exec(rest))) {
      media = "@media (min-width: 40rem)"
      rest = m[1]
    } else if ((m = /^has-\[(.+?)\]:(.+)$/.exec(rest))) {
      states.push(`:has(${arbitrary(m[1])})`)
      rest = m[2]
    } else if ((m = /^\[&>([\w-]+)\]:(.+)$/.exec(rest))) {
      const child = m[1]
      const prev = selector
      selector = (sel) => `${prev(sel)} > ${child}`
      rest = m[2]
    } else if ((m = /^group-data-\[([\w-]+)\]\/([\w-]+):(.+)$/.exec(rest))) {
      const [, attr, group] = m
      const prev = selector
      selector = (sel) => `.group\\/${group}[data-${attr}] ${prev(sel)}`
      rest = m[3]
    } else break
  }
  const decl = declare(rest)
  if (!decl) return null
  const self = selector(`.${escape(name)}${states.join("")}`)
  // space-* and divide-* style the gaps between children: every child after the first
  const css = typeof decl === "string" ? `${self} { ${decl}; }` : `${self} > * + * { ${decl.child}; }`
  return media ? `${media} { ${css} }` : css
}

// ── build ───────────────────────────────────────────────────────────────────
const rules = []
const unknown = []
for (const name of [...used].sort()) {
  if (defined.has(name) || MARKER.test(name)) continue
  const css = rule(name)
  if (css) rules.push(css)
  else unknown.push(name)
}
if (unknown.length) {
  console.error(`build-utilities: no rule for ${unknown.length} class(es): ${unknown.join(" ")}`)
  process.exit(1)
}

const contents = `/*
  Generated by scripts/build-utilities.mjs — do not edit.
  Utility classes the demos and docs pages use that Fractalstyler doesn't define,
  written with Fractalstyler's tokens and this project's palette (no raw colours,
  no Tailwind). Import it after fractalstyler.css if you copy demo markup.
  ${rules.length} classes.
*/

@keyframes n-spin { to { rotate: 360deg; } }

${rules.join("\n")}
`

if (process.argv.includes("--check")) {
  const current = existsSync(OUT) ? readFileSync(OUT, "utf8") : ""
  if (current !== contents) {
    console.error("build-utilities: src/lib/utilities.css is out of date — run pnpm utilities")
    process.exit(1)
  }
  console.log(`utilities: ${rules.length} classes, up to date`)
} else {
  writeFileSync(OUT, contents)
  console.log(`utilities: ${rules.length} classes -> src/lib/utilities.css`)
}
