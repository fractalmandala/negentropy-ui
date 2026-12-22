<script lang="ts">
  import {
    TimelineConnector as TimelineConnectorPrimitive,
    type TimelineConnectorState,
  } from "@ui-sdk/svelte/timeline"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", TimelineConnectorState> = $props()
</script>

<TimelineConnectorPrimitive
  class={cn(
    "absolute bg-line",
    className,
  )}
  {...rest}
/>