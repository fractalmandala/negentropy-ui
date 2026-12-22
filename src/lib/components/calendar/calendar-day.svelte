<script lang="ts">
  import {
    CalendarDay as CalendarDayPrimitive,
    type CalendarDayProps,
    type CalendarDayState,
  } from "@ui-sdk/svelte/calendar"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"td", CalendarDayState> & CalendarDayProps = $props()
</script>

<CalendarDayPrimitive
  class={cn(
    "relative h-lg w-8 cursor-default select-none radius-md ta-c text-md tabular-nums text-primary focus-ring",
    className,
  )}
  {...rest}
/>