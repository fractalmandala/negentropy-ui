<script lang="ts">
  import {
    ComboboxChip as ComboboxChipPrimitive,
    type ComboboxChipProps,
    type ComboboxChipState,
  } from "@ui-sdk/svelte/combobox"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", ComboboxChipState> & ComboboxChipProps<any> = $props()
</script>

<ComboboxChipPrimitive
  class={cn(
    "inline-flex ycenter gap-xs radius-sm bg-panel px-sm py-xs text-sm weight-500 text-primary",
    className,
  )}
  {...rest}
/>