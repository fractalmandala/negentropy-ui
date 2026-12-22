<script lang="ts">
  import {
    WaterfallRow as WaterfallRowPrimitive,
    type WaterfallRowProps,
    type WaterfallRowState,
  } from "@ui-sdk/svelte/waterfall"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", WaterfallRowState> & WaterfallRowProps = $props()
</script>

<WaterfallRowPrimitive
  class={cn(
    "row h-lg cursor-default ycenter gap-sm radius-md px-sm select-none",
    className,
  )}
  {...rest}
/>