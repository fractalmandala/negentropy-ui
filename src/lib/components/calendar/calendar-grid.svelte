<script lang="ts">
  import {
    CalendarGrid as CalendarGridPrimitive,
    type CalendarGridProps,
    type CalendarGridState,
  } from "@ui-sdk/svelte/calendar"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"table", CalendarGridState> & CalendarGridProps = $props()
</script>

<CalendarGridPrimitive
  class={cn(
    "w-auto",
    className,
  )}
  {...rest}
/>