<script lang="ts">
  import {
    DatePickerInput as DatePickerInputPrimitive,
    type DatePickerInputProps,
    type DatePickerInputState,
  } from "@ui-sdk/svelte/date-picker"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"input", DatePickerInputState> & DatePickerInputProps = $props()
</script>

<DatePickerInputPrimitive
  class={cn(
    "hfull wmin0 grow border-none vacant text-sm tabular-nums text-primary focus-none",
    className,
  )}
  {...rest}
/>