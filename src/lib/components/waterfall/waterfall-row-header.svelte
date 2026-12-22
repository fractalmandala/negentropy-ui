<script lang="ts">
  import {
    WaterfallRowHeader as WaterfallRowHeaderPrimitive,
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

<WaterfallRowHeaderPrimitive
  class={cn(
    "self-stretch overflow-hidden",
    className,
  )}
  {...rest}
/>