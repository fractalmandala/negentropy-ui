<script lang="ts">
  import {
    TimelineDescription as TimelineDescriptionPrimitive,
    type TimelineDescriptionState,
  } from "@ui-sdk/svelte/timeline"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", TimelineDescriptionState> = $props()
</script>

<TimelineDescriptionPrimitive
  class={cn(
    "mt-xs text-sm text-muted",
    className,
  )}
  {...rest}
/>