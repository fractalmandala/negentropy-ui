<script lang="ts">
  import {
    ComboboxItem as ComboboxItemPrimitive,
    type ComboboxItemProps,
    type ComboboxItemState,
  } from "@ui-sdk/svelte/combobox"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", ComboboxItemState> & ComboboxItemProps<any> = $props()
</script>

<ComboboxItemPrimitive
  class={cn(
    "relative row cursor-default ycenter gap-sm radius-sm py-xs pr-xl pl-sm text-md text-primary select-none",
    className,
  )}
  {...rest}
/>