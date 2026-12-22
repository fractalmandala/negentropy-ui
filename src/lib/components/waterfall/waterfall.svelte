<script lang="ts">
  import {
    Waterfall as WaterfallPrimitive,
    type WaterfallOptions,
    type WaterfallState,
  } from "@ui-sdk/svelte/waterfall"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    value = $bindable(),
    expanded = $bindable(),
    class: className,
    ...rest
  }: PartProps<"div", WaterfallState> & WaterfallOptions = $props()
</script>

<WaterfallPrimitive
  bind:value={value}
  bind:expanded={expanded}
  class={cn(
    "box relative wfull overflow-hidden radius-bs border bg-surface pad-xs text-md text-primary",
    className,
  )}
  {...rest}
/>