<script lang="ts">
  import {
    WaterfallCell as WaterfallCellPrimitive,
    type WaterfallRowPartProps,
    type WaterfallRowState,
  } from "@ui-sdk/svelte/waterfall"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", WaterfallRowState> & WaterfallRowPartProps = $props()
</script>

<WaterfallCellPrimitive
  class={cn(
    "shrink-0 self-stretch radius-md text-muted tabular-nums",
    className,
  )}
  {...rest}
/>