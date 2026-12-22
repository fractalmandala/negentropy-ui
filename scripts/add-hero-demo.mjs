// Moves the first <DemoShow> of the Demos section to the top of each
// component md page, above <Section id="installation">, as the page's key
// demo. Idempotent: pages that already have a DemoShow before their first
// Section are skipped.
import { readdirSync, readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const root = process.argv[2] ?? new URL("..", import.meta.url).pathname
const pagesDir = join(root, "src/docs/pages")

const demoBlock = (lines, from) => {
  const start = lines.findIndex((l, i) => i >= from && l.trim() === "<DemoShow")
  if (start === -1) return null
  const end = lines.findIndex((l, i) => i > start && l.trim() === "/>")
  if (end === -1) return null
  return { start, end, text: lines.slice(start, end + 1) }
}

let moved = 0
let skipped = 0
for (const file of readdirSync(pagesDir).filter((f) => f.endsWith(".md"))) {
  const path = join(pagesDir, file)
  const lines = readFileSync(path, "utf8").split("\n")
  const inst = lines.findIndex((l) => l.includes('<Section id="installation"'))
  const demos = lines.findIndex((l) => l.includes('<Section id="demos"'))
  if (inst === -1 || demos === -1) {
    console.error(`skip ${file}: no installation/demos section`)
    skipped++
    continue
  }
  if (demoBlock(lines, 0) && demoBlock(lines, 0).start < inst) {
    skipped++ // hero already present
    continue
  }
  const hero = demoBlock(lines, demos)
  if (!hero) {
    console.error(`skip ${file}: no DemoShow in demos section`)
    skipped++
    continue
  }
  const withoutHero = [...lines.slice(0, hero.start), ...lines.slice(hero.end + 1)]
  // Drop the blank line the block left behind, if any.
  if (withoutHero[hero.start] === "" && withoutHero[hero.start - 1] === "")
    withoutHero.splice(hero.start, 1)
  const insertAt = withoutHero.findIndex((l) => l.includes('<Section id="installation"'))
  const out = [
    ...withoutHero.slice(0, insertAt),
    ...hero.text,
    "",
    ...withoutHero.slice(insertAt),
  ]
  writeFileSync(path, out.join("\n"))
  moved++
}
console.log(`hero demos: ${moved} moved, ${skipped} skipped`)
