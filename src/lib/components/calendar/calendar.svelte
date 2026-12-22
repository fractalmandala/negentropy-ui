<script lang="ts">
  import {
    Calendar as CalendarPrimitive,
    type CalendarOptions,
    type CalendarState,
    type CalendarValue,
    type ISOMonth,
  } from "@ui-sdk/svelte/calendar"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    value = $bindable(),
    month = $bindable(),
    class: className,
    ...rest
  }: PartProps<"div", CalendarState> &
    Omit<CalendarOptions, "value" | "month"> & {
      value?: CalendarValue
      month?: ISOMonth
    } = $props()
</script>

<CalendarPrimitive
  bind:value={value}
  bind:month={month}
  class={cn(
    "box wmax gap-xs radius-bs border bg-surface pad-sm text-md text-primary shad-sm",
    className,
  )}
  {...rest}
/>