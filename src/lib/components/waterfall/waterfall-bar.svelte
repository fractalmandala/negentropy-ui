<script lang="ts">
  import {
    WaterfallBar as WaterfallBarPrimitive,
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

<WaterfallBarPrimitive
  class={cn(
    "relative min0 grow self-stretch radius-md",
    className,
  )}
  {...rest}
/>