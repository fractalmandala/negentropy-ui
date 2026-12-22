<script lang="ts">
  import { PageHeader, Section, Demo } from "#docs"
  import { Button } from "#lib/components/button"
  import { Switch } from "#lib/components/switch"
  import registry from "#lib/registry.json"
  import { ArrowRight, BookOpen, SwatchBook, Rocket } from "@lucide/svelte"

  let enabled = $state(true)

  const tryCode = `<script lang="ts">
  import { Button } from "#lib/components/button"
  import { Switch } from "#lib/components/switch"
  let enabled = $state(true)
<\/script>

<Button>Get started</Button>
<label class="flex items-center gap-3 text-sm text-fg">
  <Switch bind:checked={enabled} />
  Enabled {enabled ? "yes" : "no"}
</label>`

  const guides = [
    {
      href: "/docs/getting-started",
      title: "Getting started",
      description: "Install, run the docs site, and render your first component.",
      icon: BookOpen,
    },
    {
      href: "/docs/theming",
      title: "Theming",
      description: "The semantic tokens, dark and light, and how to recolor everything.",
      icon: SwatchBook,
    },
    {
      href: "/docs/patterns",
      title: "Usage patterns",
      description: "Parts, class merging, snippets, controlled state and data attributes.",
      icon: Rocket,
    },
  ]
</script>

<svelte:head>
  <title>Documentation — Negentropy UI</title>
</svelte:head>


	  <PageHeader
    title="Negentropy UI"
    description="v0.1.0 - 54 components | 9 categories"
  />

	<article class="prose-content">
		<section data-section="overview" class="box">
			<h2 class="page-heading-xl">Documentation and Components Generated Together</h2>
			<p>
				A component and its documentation are one. No component is done until its docs page is
      real, complete and renders — a script gate enforces that on every build. Try a couple of  components right here.
			</p>
			<Demo code={tryCode}>
				<div class="row wrap gap-bs items-center">
					<Button>Get started</Button>
					<label class="row gap-bs text-sm">
						<Switch bind:checked={enabled} />
						Enabled {enabled ? "yes" : "no"}
					</label>
				</div>
			</Demo>
		</section>
		<section data-section="guides" class="box">
			<h2 class="page-heading-xl">Guides</h2>
		    <div class="grid-3 gap-bs mt-sm">
      {#each guides as g (g.href)}
        <a href={g.href} class="card elevated shad-hover-sm py-lg px-bs modern">
          <h3 class="card-title">
            {g.title}
          </h3>
          <p class="card-desc">{g.description}</p>
					<ArrowRight size={14} />
        </a>
      {/each}
    </div>
		</section>
		<section data-section="catalog" class="box mt-md">
			<h2 class="page-heading-xl">Components Catalog</h2>
			<p>
				{registry.count} components across {registry.categories.length} categories. The full catalog
      with descriptions lives on the home page; the sidebar lists every component.
			</p>
			<div class="row wrap gap-bs">
				 {#each registry.categories as cat (cat)}
					<span class="secondary text-sm px-sm round">{cat}</span>
				 {/each}
			</div>
		</section>
	</article>
