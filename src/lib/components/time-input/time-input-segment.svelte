<script lang="ts">
  import {
    TimeInputSegment as TimeInputSegmentPrimitive,
    type TimeInputSegmentProps,
    type TimeInputSegmentState,
  } from "@ui-sdk/svelte/time-input"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"input", TimeInputSegmentState> & TimeInputSegmentProps = $props()
</script>

<TimeInputSegmentPrimitive
  class={cn(
    "radius-sm border-none px-xs ta-c placeholder-muted",
    className,
  )}
  {...rest}
/>