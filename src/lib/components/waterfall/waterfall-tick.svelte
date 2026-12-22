<script lang="ts">
  import {
    WaterfallTick as WaterfallTickPrimitive,
    type WaterfallTimeProps,
    type WaterfallTimeState,
  } from "@ui-sdk/svelte/waterfall"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"span", WaterfallTimeState> & WaterfallTimeProps = $props()
</script>

<WaterfallTickPrimitive
  class={cn(
    "absolute text-xs tabular-nums",
    className,
  )}
  {...rest}
/>