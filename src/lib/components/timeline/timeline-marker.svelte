<script lang="ts">
  import {
    TimelineMarker as TimelineMarkerPrimitive,
    type TimelineMarkerState,
  } from "@ui-sdk/svelte/timeline"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", TimelineMarkerState> = $props()
</script>

<TimelineMarkerPrimitive
  class={cn(
    "grid h-md square shrink-0 center radius-full border-2 border-strong bg-surface",
    className,
  )}
  {...rest}
/>