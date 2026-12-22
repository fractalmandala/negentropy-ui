<script lang="ts">
  import {
    TimelineItem as TimelineItemPrimitive,
    type TimelineItemProps,
    type TimelineItemState,
  } from "@ui-sdk/svelte/timeline"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", TimelineItemState> & TimelineItemProps = $props()
</script>

<TimelineItemPrimitive
  class={cn(
    "relative grid ytop cgap-md radius-md pb-lg",
    className,
  )}
  {...rest}
/>