<script lang="ts">
  import { PageHeader } from "#docs"
  import registry from "#lib/registry.json"

  const migrated = new Set(
    Object.keys(import.meta.glob("../../docs/pages/*.md")).map((p) =>
      p.slice(p.lastIndexOf("/") + 1, -3),
    ),
  )

  const groups = registry.categories
    .map((category) => ({
      category,
      components: registry.components.filter(
        (c) => c.category === category && migrated.has(c.slug),
      ),
    }))
    .filter((g) => g.components.length > 0)
</script>

<svelte:head>
  <title>Documentation — Negentropy UI</title>
</svelte:head>

<PageHeader
  title="Negentropy UI"
  description="v0.1.0 - 54 components | 9 categories"
/>

<article class="box gap-3xl">
	  {#each groups as g (g.category)}
    <section class="box gap-lg">
      <h2 class="page-heading-xl">
        {g.category}
      </h2>
			<div class="grid-3 gap-bs">
				 {#each g.components as c (c.slug)}
					<a class="card box gap-xs shad-hover-sm pad-bs border-subtle modern" href="/documentation/{c.slug}">
						<span class="text-bs weight-600">{c.name}</span>
						<span class="card-desc text-secondary">{c.description}</span>
					</a>
				 {/each}
			</div>
    </section>
  {/each}
</article>
