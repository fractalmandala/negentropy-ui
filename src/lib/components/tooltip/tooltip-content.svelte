<script lang="ts">
  import {
    TooltipContent as TooltipContentPrimitive,
    type TooltipContentProps,
    type TooltipContentState,
  } from "@ui-sdk/svelte/tooltip"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", TooltipContentState> & TooltipContentProps = $props()
</script>

<TooltipContentPrimitive
  class={cn(
    "z-modal row ycenter gap-sm radius-md border bg-panel px-sm py-xs text-xs text-primary shad-lg",
    className,
  )}
  {...rest}
/>