<script lang="ts">
  import {
    ColorPickerAreaThumb as ColorPickerAreaThumbPrimitive,
    type ColorPickerAreaProps,
    type ColorPickerState,
  } from "@ui-sdk/svelte/color-picker"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", ColorPickerState> & ColorPickerAreaProps = $props()
</script>

<ColorPickerAreaThumbPrimitive
  class={cn(
    "absolute h-sm square radius-full border-2 border-white",
    className,
  )}
  {...rest}
/>