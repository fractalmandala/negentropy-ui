<script lang="ts">
  import {
    ColorPicker as ColorPickerPrimitive,
    type ColorPickerOptions,
    type ColorPickerState,
  } from "@ui-sdk/svelte/color-picker"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    value = $bindable(),
    class: className,
    ...rest
  }: PartProps<"div", ColorPickerState> & ColorPickerOptions = $props()
</script>

<ColorPickerPrimitive
  bind:value={value}
  class={cn(
    "box gap-md",
    className,
  )}
  {...rest}
/>