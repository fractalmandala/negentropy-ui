<script lang="ts">
  import {
    ComboboxCreate as ComboboxCreatePrimitive,
    type ComboboxCreateProps,
    type ComboboxCreateState,
  } from "@ui-sdk/svelte/combobox"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", ComboboxCreateState> & ComboboxCreateProps = $props()
</script>

<ComboboxCreatePrimitive
  class={cn(
    "relative row cursor-default ycenter gap-sm radius-sm px-sm py-xs text-sm text-theme select-none icon",
    className,
  )}
  {...rest}
/>