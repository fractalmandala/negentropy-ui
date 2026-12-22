<script lang="ts">
  import {
    DateInputSegment as DateInputSegmentPrimitive,
    type DateInputSegmentProps,
    type DateInputSegmentState,
  } from "@ui-sdk/svelte/date-input"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"input", DateInputSegmentState> & DateInputSegmentProps = $props()
</script>

<DateInputSegmentPrimitive
  class={cn(
    "radius-sm border-none px-xs ta-c placeholder-muted",
    className,
  )}
  {...rest}
/>