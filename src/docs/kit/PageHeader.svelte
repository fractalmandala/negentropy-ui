<script lang="ts">
  let {
    title,
    description,
    entry,
  }: { title: string; description: string; entry?: string } = $props()
</script>


<header class="page-header box gap-xs mb-bs">
	<h1 class="page-title-sm weight-500">{title}</h1>
	<p class="page-desc text-secondary">{description}</p>
	{#if entry}
	<div class="row ycenter gap-sm mt-md">
		<span class="text-sm">Install: </span><code>{entry}</code>
	</div>
	{/if}
</header>