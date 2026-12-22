<script lang="ts">
  import {
    DatePickerContent as DatePickerContentPrimitive,
    type DatePickerContentProps,
    type DatePickerContentState,
  } from "@ui-sdk/svelte/date-picker"
  import type { PartProps, PopupContainer } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", DatePickerContentState> &
    Omit<DatePickerContentProps, "container"> & {
      container?: PopupContainer
    } = $props()
</script>

<DatePickerContentPrimitive
  class={cn(
    "box z-modal gap-xs scroll-y radius-bs border bg-surface pad-sm text-md text-primary shad-lg",
    className,
  )}
  {...rest}
/>