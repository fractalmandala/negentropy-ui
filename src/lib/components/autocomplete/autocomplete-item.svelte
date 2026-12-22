<script lang="ts">
  import {
    AutocompleteItem as AutocompleteItemPrimitive,
    type AutocompleteItemProps,
    type AutocompleteItemState,
  } from "@ui-sdk/svelte/autocomplete"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", AutocompleteItemState> & AutocompleteItemProps = $props()
</script>

<AutocompleteItemPrimitive
  class={cn(
    "relative row cursor-default ycenter gap-sm radius-sm px-sm py-xs text-md text-primary select-none",
    className,
  )}
  {...rest}
/>