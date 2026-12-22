<script lang="ts">
  import {
    ColorPickerArea as ColorPickerAreaPrimitive,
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

<ColorPickerAreaPrimitive
  class={cn(
    "relative radius-md",
    className,
  )}
  {...rest}
/>