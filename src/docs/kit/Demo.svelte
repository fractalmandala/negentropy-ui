<script lang="ts">
  import type { Snippet } from "svelte"
  import { Code2 } from "@lucide/svelte"
  import CodeBlock from "./CodeBlock.svelte"

  let {
    title,
    description,
    code,
    lang = "svelte",
    children,
  }: {
    title?: string
    description?: string
    code: string
    lang?: string
    children: Snippet
  } = $props()

  let showCode = $state(false)
</script>

<!-- data-demo is the deterministic marker the validator counts. -->
<div data-demo class="overflow-hidden">
  {#if title || description}
    <div class="box">
      {#if title}<h3 class="text-sm">{title}</h3>{/if}
      {#if description}<p class="text-sm text-muted">{description}</p>{/if}
    </div>
  {/if}

  <div class="row wrap xcenter ycenter" data-demo-preview>
    {@render children()}
  </div>

  <div class="row wrap xcenter ycenter">
    <button
      type="button"
      onclick={() => (showCode = !showCode)}
      class="ghost row ycenter gap-sm modern"
      aria-expanded={showCode}
    >
      <Code2 size={14} aria-hidden="true" />
      {showCode ? "Hide code" : "Show code"}
    </button>
  </div>

  {#if showCode}
    <div class="bt">
      <CodeBlock {code} {lang} />
    </div>
  {/if}
</div>