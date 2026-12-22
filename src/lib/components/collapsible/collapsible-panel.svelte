<script lang="ts">
  import {
    CollapsiblePanel as CollapsiblePanelPrimitive,
    type CollapsiblePanelProps,
    type CollapsiblePanelState,
  } from "@ui-sdk/svelte/collapsible"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", CollapsiblePanelState> & CollapsiblePanelProps = $props()
</script>

<CollapsiblePanelPrimitive
  class={cn(
    "overflow-hidden text-md text-muted",
    className,
  )}
  {...rest}
/>