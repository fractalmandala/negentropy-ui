<script lang="ts">
  import {
    CalendarMonthSelect as CalendarMonthSelectPrimitive,
    type CalendarSelectState,
  } from "@ui-sdk/svelte/calendar"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"select", CalendarSelectState> = $props()
</script>

<CalendarMonthSelectPrimitive
  class={cn(
    "h-lg min0 grow radius-md border bg-surface px-sm text-md text-primary",
    className,
  )}
  {...rest}
/>