import { error } from "@sveltejs/kit"
import type { Component } from "svelte"
import registry from "#lib/registry.json"

const pages = import.meta.glob<{ default: Component<any, any> }>(
  "../../../docs/pages/*.md",
)
const guidePages = import.meta.glob<{ default: Component<any, any> }>(
  "../../../docs/guides/*.md",
)

const guidesMeta: Record<string, { name: string; description: string; entry?: string }> = {
  "getting-started": {
    name: "Getting started",
    description:
      "Install Negentropy UI from npm, wire Tailwind CSS v4, and render your first component.",
  },
  theming: {
    name: "Theming",
    description:
      "The semantic tokens behind every component, dark and light themes, and how to recolor the whole library.",
  },
  patterns: {
    name: "Usage patterns",
    description:
      "Parts, class merging, render and children snippets, controlled state and data attributes.",
  },
}

const slugOf = (path: string) => path.slice(path.lastIndexOf("/") + 1, -3)

export const prerender = true

export function entries() {
  return [
    ...Object.keys(pages).map((path) => ({ slug: slugOf(path) })),
    ...Object.keys(guidePages).map((path) => ({ slug: slugOf(path) })),
  ]
}

export async function load({ params }) {
  const { slug } = params
  const page =
    pages[`../../../docs/pages/${slug}.md`] ??
    guidePages[`../../../docs/guides/${slug}.md`]
  const entry =
    registry.components.find((c) => c.slug === slug) ?? guidesMeta[slug]
  if (!page || !entry) error(404, `No documentation page for "${slug}"`)
  const component = (await page()).default
  return { component, entry }
}
