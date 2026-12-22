<script lang="ts">
  import {
    ColorPickerSlider as ColorPickerSliderPrimitive,
    type ColorPickerSliderProps,
    type ColorPickerSliderState,
  } from "@ui-sdk/svelte/color-picker"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", ColorPickerSliderState> & ColorPickerSliderProps = $props()
</script>

<ColorPickerSliderPrimitive
  class={cn(
    "relative radius-full",
    className,
  )}
  {...rest}
/>