<script lang="ts">
  import {
    ColorPickerSwatchItem as ColorPickerSwatchItemPrimitive,
    type ColorPickerSwatchItemProps,
    type ColorPickerSwatchItemState,
  } from "@ui-sdk/svelte/color-picker"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"button", ColorPickerSwatchItemState, "type" | "onclick"> &
    ColorPickerSwatchItemProps = $props()
</script>

<ColorPickerSwatchItemPrimitive
  class={cn(
    "square wfull pointer radius-md pad-none",
    className,
  )}
  {...rest}
/>