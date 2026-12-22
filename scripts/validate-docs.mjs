// Iteration-2 docs gate. A markdown page is "done" when it exists with its
// required sections, its demos are extracted as real (type-checked) Svelte
// files, and nothing is filler. Component pages additionally need a typed
// api data module, the six standard sections, and a key demo above the
// first section. Structure here, rendered proof in smoke.mjs.
//
//   node scripts/validate-docs.mjs                 # every migrated page
//   node scripts/validate-docs.mjs tabs patterns   # a subset
import { readdirSync, readFileSync, existsSync } from "node:fs"
import { join, dirname } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const pagesDir = join(root, "src/docs/pages")
const guidesDir = join(root, "src/docs/guides")
const dataDir = join(root, "src/docs/data")
const demosDir = join(root, "src/demos")
const registryPath = join(root, "src/lib/registry.json")

const REQUIRED_SECTIONS = [
  "installation",
  "usage",
  "demos",
  "variants",
  "api",
  "accessibility",
]
const GUIDE_SECTIONS = {
  "getting-started": [
    "overview",
    "requirements",
    "installation",
    "first-component",
    "next-steps",
  ],
  theming: ["overview", "tokens", "themes", "customization"],
  patterns: ["overview", "parts", "styling", "snippets", "controlled", "state"],
}
const MIN_DEMOS = 3
const MIN_GUIDE_DEMOS = 1
const BANNED = [
  /\bTODO\b/,
  /\bFIXME\b/,
  /placeholder (text|content|here|copy)/i,
  /as a placeholder/i,
  /insert placeholder/i,
  /lorem ipsum/i,
  /coming soon/i,
]

if (!existsSync(registryPath)) {
  console.error("validate-docs: run `pnpm registry` first")
  process.exit(1)
}
const registry = JSON.parse(readFileSync(registryPath, "utf8"))
const knownSlugs = new Set(registry.components.map((c) => c.slug))

const listMd = (dir) =>
  existsSync(dir)
    ? readdirSync(dir)
        .filter((f) => f.endsWith(".md"))
        .map((f) => f.slice(0, -3))
    : []

const migrated = listMd(pagesDir)
const guideSlugs = listMd(guidesDir)

const only = process.argv.slice(2)
const targets = only.length ? only : [...migrated, ...guideSlugs]

const errors = []
const fail = (slug, msg) => errors.push(`[${slug}] ${msg}`)

function checkBanned(slug, text, where) {
  for (const re of BANNED) {
    if (re.test(text)) fail(slug, `${where} contains banned marker ${re}`)
  }
}

function checkDemos(slug, page, minimum) {
  const demoShows = (page.match(/<DemoShow[\s>]/g) || []).length
  if (demoShows < minimum) {
    fail(slug, `page has ${demoShows} <DemoShow> blocks, needs >= ${minimum}`)
  }
  if (!page.includes(`../../demos/${slug}/`)) {
    fail(slug, `page does not import any demo from src/demos/${slug}/`)
  }
  const demoDir = join(demosDir, slug)
  const demoFiles = existsSync(demoDir)
    ? readdirSync(demoDir).filter((f) => f.endsWith(".svelte"))
    : []
  if (demoFiles.length < minimum) {
    fail(slug, `src/demos/${slug}/ has ${demoFiles.length} demo files, needs >= ${minimum}`)
  }
  for (const d of demoFiles) {
    checkBanned(slug, readFileSync(join(demoDir, d), "utf8"), `demo ${d}`)
  }
}

for (const slug of targets) {
  const isGuide = slug in GUIDE_SECTIONS
  const dir = isGuide ? guidesDir : pagesDir
  const pagePath = join(dir, slug + ".md")

  if (!isGuide && !knownSlugs.has(slug)) {
    fail(slug, "no component with this slug in the registry")
  }
  if (isGuide && !knownSlugs.has(slug) && !existsSync(pagePath)) {
    fail(slug, "unknown guide slug")
  }

  if (!existsSync(pagePath)) {
    fail(slug, `missing markdown page src/docs/${isGuide ? "guides" : "pages"}/${slug}.md`)
    continue
  }
  const page = readFileSync(pagePath, "utf8")

  const sections = isGuide ? GUIDE_SECTIONS[slug] : REQUIRED_SECTIONS
  for (const section of sections) {
    if (!page.includes(`id="${section}"`)) {
      fail(slug, `page missing required section "${section}" (<Section id="${section}">)`)
    }
  }

  if (!isGuide) {
    const hero = page.search(/<DemoShow[\s>]/)
    const firstSection = page.search(/<Section[\s>]/)
    if (hero === -1 || firstSection === -1 || hero > firstSection) {
      fail(slug, "component page must open with a key demo (<DemoShow>) before its first <Section>")
    }
  }

  checkDemos(slug, page, isGuide ? MIN_GUIDE_DEMOS : MIN_DEMOS)
  checkBanned(slug, page, "page")

  if (!isGuide) {
    const dataPath = join(dataDir, slug + ".ts")
    if (!existsSync(dataPath)) {
      fail(slug, "missing api data module src/docs/data/" + slug + ".ts")
    } else {
      const data = readFileSync(dataPath, "utf8")
      if (!data.includes("PropRow")) {
        fail(slug, "api data module must type its rows with PropRow from #docs")
      }
      checkBanned(slug, data, "api data")
    }
  }
}

if (errors.length) {
  console.error(`DOCS VALIDATION FAILED (${errors.length} problem(s)):\n`)
  for (const e of errors) console.error("  - " + e)
  process.exit(1)
}
const doneComponents = migrated.filter((s) => knownSlugs.has(s)).length
console.log(
  `docs validation passed: ${targets.length} page(s) (${doneComponents}/${registry.count} components + ${guideSlugs.length}/3 guides migrated), each with markdown + real demos${only.length ? "" : " + typed api data"}.`,
)
