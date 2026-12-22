<script lang="ts">
  import { PageHeader } from "#docs"

  let { data } = $props()
  const Page = $derived(data.component)
</script>

<svelte:head>
  <title>{data.entry.name} — Negentropy UI</title>
</svelte:head>

<div class="page-shell">
<PageHeader
  title={data.entry.name}
  description={data.entry.description}
  entry={data.entry.entry}
/>
<Page />
</div>
