<script lang="ts">
  import {
    ColorPickerSwatch as ColorPickerSwatchPrimitive,
    type ColorPickerState,
  } from "@ui-sdk/svelte/color-picker"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", ColorPickerState> = $props()
</script>

<ColorPickerSwatchPrimitive
  class={cn(
    "h-lg square shrink-0 radius-md",
    className,
  )}
  {...rest}
/>