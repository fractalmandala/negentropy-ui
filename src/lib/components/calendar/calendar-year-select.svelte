<script lang="ts">
  import {
    CalendarYearSelect as CalendarYearSelectPrimitive,
    type CalendarSelectState,
  } from "@ui-sdk/svelte/calendar"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"select", CalendarSelectState> = $props()
</script>

<CalendarYearSelectPrimitive
  class={cn(
    "h-lg min0 grow radius-md border bg-surface px-sm text-md text-primary",
    className,
  )}
  {...rest}
/>