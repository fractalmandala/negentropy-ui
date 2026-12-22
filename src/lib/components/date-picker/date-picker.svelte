<script lang="ts">
  import {
    DatePicker as DatePickerPrimitive,
    type DatePickerOptions,
    type DatePickerState,
    type DatePickerValue,
    type ISOMonth,
  } from "@ui-sdk/svelte/date-picker"
  import type { PartProps, PopupContainer } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"


  let {
    value = $bindable(),
    month = $bindable(),
    open = $bindable(),
    class: className,
    ...rest
  }: PartProps<"div", DatePickerState> &
    Omit<DatePickerOptions, "value" | "month" | "open" | "container"> & {
      value?: DatePickerValue
      month?: ISOMonth
      open?: boolean
      container?: PopupContainer
    } = $props()
</script>

<DatePickerPrimitive
  bind:value={value}
  bind:month={month}
  bind:open={open}
  class={cn(
    "box ytop gap-sm",
    className,
  )}
  {...rest}
/>