<script lang="ts">
  import type { Component } from "svelte"
	import '#lib/components/button/button.svelte'
	import { slide } from 'svelte/transition'
  import { Code2 } from "@lucide/svelte"
  import { CodeBlock } from "#docs"

  let {
    title,
    description,
    source,
    component: DemoComponent,
  }: {
    title?: string
    description?: string
    source: string
    // App-private docs seam: demo components are prop-less by contract.
    component: Component<any, any>
  } = $props()

  let showCode = $state(false)

  const shown = $derived(
    source.replace(/\s*<script[^>]*>[\s\S]*?<\/script>/, "").trim(),
  )
</script>

<!-- data-demo keeps the marker the docs gates count. -->
<div data-demo class="overflow-hidden border bg-surface">
  <div class="key-demo-box" data-demo-preview>
    <DemoComponent />
  </div>
  <div class="row ycenter xleft">
    <button
      type="button"
      onclick={() => (showCode = !showCode)}
      class="ghost text-xs text-secondary h-bs"
      aria-expanded={showCode}
    >
      <Code2 size={14} aria-hidden="true" />
      {showCode ? "Hide code" : "Show code"}
    </button>
  </div>
  {#if showCode}
    <div class="x" transition:slide>
      <CodeBlock code={shown} lang="svelte" />
    </div>
  {/if}
</div>
