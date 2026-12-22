<script lang="ts">
  import {
    CalendarWeekday as CalendarWeekdayPrimitive,
    type CalendarWeekdayProps,
    type CalendarWeekdayState,
  } from "@ui-sdk/svelte/calendar"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"th", CalendarWeekdayState> & CalendarWeekdayProps = $props()
</script>

<CalendarWeekdayPrimitive
  class={cn("h-lg w-8 ta-c text-sm weight-400 text-muted", className)}
  {...rest}
/>