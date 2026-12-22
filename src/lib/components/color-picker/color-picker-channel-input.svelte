<script lang="ts">
  import {
    ColorPickerChannelInput as ColorPickerChannelInputPrimitive,
    type ColorPickerChannelInputProps,
    type ColorPickerState,
  } from "@ui-sdk/svelte/color-picker"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"input", ColorPickerState, "value"> & ColorPickerChannelInputProps = $props()
</script>

<ColorPickerChannelInputPrimitive
  class={cn(
    "wfull min0 radius-md border bg-surface px-sm py-xs ta-c text-md tabular-nums text-primary",
    className,
  )}
  {...rest}
/>