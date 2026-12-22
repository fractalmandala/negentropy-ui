<script lang="ts">
  import {
    SegmentedControlIndicator as SegmentedControlIndicatorPrimitive,
    type SegmentedControlIndicatorState,
  } from "@ui-sdk/svelte/segmented-control"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"span", SegmentedControlIndicatorState> = $props()
</script>

<SegmentedControlIndicatorPrimitive
  class={cn(
    "absolute radius-md bg-surface shad-sm",
    className,
  )}
  {...rest}
/>