<script lang="ts">
  import {
    WaterfallIndicator as WaterfallIndicatorPrimitive,
    type WaterfallRowPartProps,
    type WaterfallRowState,
  } from "@ui-sdk/svelte/waterfall"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"span", WaterfallRowState> & WaterfallRowPartProps = $props()
</script>

<WaterfallIndicatorPrimitive
  class={cn(
    "row shrink-0 text-muted",
    className,
  )}
  {...rest}
/>