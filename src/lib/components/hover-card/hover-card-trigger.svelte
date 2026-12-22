<script lang="ts">
  import {
    HoverCardTrigger as HoverCardTriggerPrimitive,
    type HoverCardTriggerProps,
    type HoverCardTriggerState,
  } from "@ui-sdk/svelte/hover-card"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"a", HoverCardTriggerState> & HoverCardTriggerProps = $props()
</script>

<HoverCardTriggerPrimitive
  class={cn(
    "radius-xs weight-500 text-primary hover-underline-primary",
    className,
  )}
  {...rest}
/>