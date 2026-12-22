<script lang="ts">
  import {
    ColorPickerEyeDropper as ColorPickerEyeDropperPrimitive,
    type ColorPickerState,
  } from "@ui-sdk/svelte/color-picker"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"button", ColorPickerState, "type" | "onclick"> = $props()
</script>

<ColorPickerEyeDropperPrimitive
  class={cn(
    "inline-flex h-lg square shrink-0 ycenter xcenter radius-md border border-strong text-primary",
    "hover-bg-panel",
    "icon",
    className,
  )}
  {...rest}
/>