<script lang="ts">
  import {
    SegmentedControlItem as SegmentedControlItemPrimitive,
    type SegmentedControlItemProps,
    type SegmentedControlItemState,
  } from "@ui-sdk/svelte/segmented-control"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"button", SegmentedControlItemState> & SegmentedControlItemProps = $props()
</script>

<SegmentedControlItemPrimitive
  class={cn(
    "relative z-raised inline-flex h-lg ycenter xcenter gap-sm radius-md px-md text-sm weight-500 nowrap text-muted hover-text-primary icon",
    className,
  )}
  {...rest}
/>