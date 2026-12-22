<script lang="ts">
  import { Button } from "#lib/components/button"
</script>

<Button tone="outline">
  {#snippet render({ props })}
    <a {...props} href="/docs/tabs">Go to Tabs</a>
  {/snippet}
</Button>
