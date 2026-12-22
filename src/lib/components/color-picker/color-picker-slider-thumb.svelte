<script lang="ts">
  import {
    ColorPickerSliderThumb as ColorPickerSliderThumbPrimitive,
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

<ColorPickerSliderThumbPrimitive
  class={cn(
    "absolute h-sm square radius-full border-2 border-white",
    className,
  )}
  {...rest}
/>