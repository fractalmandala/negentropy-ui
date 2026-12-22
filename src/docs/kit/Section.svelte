<script lang="ts">
  import type { Snippet } from "svelte"

  let {
    id,
    title,
    children,
  }: { id: string; title: string; children: Snippet } = $props()
</script>

<!-- data-section is the deterministic marker the validator requires. -->
<section data-section={id} {id} class="box">
  <h2>
    <a href={`#${id}`} class="text-faint transition-colors hover:text-accent" aria-hidden="true">#</a>
    {title}
  </h2>
  <div class="box">
    {@render children()}
  </div>
</section>