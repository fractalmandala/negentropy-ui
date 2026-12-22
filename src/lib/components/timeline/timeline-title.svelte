<script lang="ts">
  import {
    TimelineTitle as TimelineTitlePrimitive,
    type TimelineTitleState,
  } from "@ui-sdk/svelte/timeline"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", TimelineTitleState> = $props()
</script>

<TimelineTitlePrimitive
  class={cn(
    "text-sm lh13 weight-500 text-primary",
    className,
  )}
  {...rest}
/>