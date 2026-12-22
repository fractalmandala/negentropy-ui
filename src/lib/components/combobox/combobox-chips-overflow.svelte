<script lang="ts">
  import {
    ComboboxChipsOverflow as ComboboxChipsOverflowPrimitive,
    type ComboboxChipsOverflowState,
  } from "@ui-sdk/svelte/combobox"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"span", ComboboxChipsOverflowState> = $props()
</script>

<ComboboxChipsOverflowPrimitive
  class={cn(
    "themed inline-flex ycenter radius-sm px-sm py-xs text-sm weight-500 text-theme",
    className,
  )}
  {...rest}
/>