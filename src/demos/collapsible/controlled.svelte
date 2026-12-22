<script lang="ts">
  import {
    Collapsible,
    CollapsibleTrigger,
    CollapsiblePanel,
    createCollapsibleController,
  } from "#lib/components/collapsible"
  import { Button } from "#lib/components/button"
  import { ChevronDown } from "@lucide/svelte"

  const collapsible = createCollapsibleController()
  let open = $state(false)
</script>

<div class="w-full max-w-sm space-y-3">
  <Button size="sm" tone="outline" onclick={() => collapsible.toggle()}>Toggle</Button>
  <Collapsible variant="card" bind:open={open} controller={collapsible}>
    <CollapsibleTrigger>
      Recovery codes
      <ChevronDown aria-hidden="true" />
    </CollapsibleTrigger>
    <CollapsiblePanel>
      <div class="space-y-2 pb-1">
        <p class="font-mono">7KQ2-M9XD · P4TR-8HZC · W3NB-6JUE</p>
        <Button size="sm" onclick={() => collapsible.close()}>Done</Button>
      </div>
    </CollapsiblePanel>
  </Collapsible>
  <p class="text-xs text-faint">{open ? "Open" : "Closed"}</p>
</div>
