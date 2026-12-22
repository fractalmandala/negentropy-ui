<script lang="ts">
  import {
    ListboxItem as ListboxItemPrimitive,
    type ListboxItemProps,
    type ListboxItemState,
  } from "@ui-sdk/svelte/listbox"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", ListboxItemState> & ListboxItemProps<any> = $props()
</script>

<ListboxItemPrimitive
  class={cn(
    "relative row cursor-default ycenter gap-sm radius-sm py-xs pr-xl pl-sm text-md text-primary select-none",
    className,
  )}
  {...rest}
/>