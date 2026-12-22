<script lang="ts">
  import {
    DatePickerPreset as DatePickerPresetPrimitive,
    type DatePickerPresetProps,
    type DatePickerPresetState,
  } from "@ui-sdk/svelte/date-picker"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"button", DatePickerPresetState, "value"> & DatePickerPresetProps = $props()
</script>

<DatePickerPresetPrimitive
  class={cn(
    "inline-flex h-lg ycenter xcenter radius-md px-sm text-md text-muted hover-bg-panel hover-text-primary",
    className,
  )}
  {...rest}
/>