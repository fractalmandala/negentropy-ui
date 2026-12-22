<script lang="ts">
  import {
    TriggerMenuEmpty as TriggerMenuEmptyPrimitive,
    type TriggerMenuEmptyState,
  } from "@ui-sdk/svelte/trigger-menu"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", TriggerMenuEmptyState> = $props()
</script>

<TriggerMenuEmptyPrimitive
  class={cn("px-sm py-lg ta-c text-md text-muted", className)}
  {...rest}
/>