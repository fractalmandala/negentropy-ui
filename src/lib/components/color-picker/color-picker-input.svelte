<script lang="ts">
  import {
    ColorPickerInput as ColorPickerInputPrimitive,
    type ColorPickerState,
  } from "@ui-sdk/svelte/color-picker"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"input", ColorPickerState, "value"> = $props()
</script>

<ColorPickerInputPrimitive
  class={cn(
    "wfull min0 radius-md border bg-surface px-md py-xs font-mono text-md text-primary",
    className,
  )}
  {...rest}
/>