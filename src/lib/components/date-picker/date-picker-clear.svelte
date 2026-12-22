<script lang="ts">
  import {
    DatePickerClear as DatePickerClearPrimitive,
    type DatePickerClearState,
  } from "@ui-sdk/svelte/date-picker"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"button", DatePickerClearState> = $props()
</script>

<DatePickerClearPrimitive
  class={cn(
    "inline-flex h-lg square shrink-0 ycenter xcenter radius-md text-muted hover-bg-panel hover-text-primary icon",
    className,
  )}
  {...rest}
/>