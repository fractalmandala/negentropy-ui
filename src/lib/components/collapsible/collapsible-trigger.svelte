<script lang="ts">
  import {
    CollapsibleTrigger as CollapsibleTriggerPrimitive,
    type CollapsibleTriggerState,
  } from "@ui-sdk/svelte/collapsible"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"button", CollapsibleTriggerState> = $props()
</script>

<CollapsibleTriggerPrimitive
  class={cn(
    "inline-flex ycenter xbetween gap-sm radius-md px-xs py-xs text-md weight-500 text-primary hover-text-theme",
    className,
  )}
  {...rest}
/>