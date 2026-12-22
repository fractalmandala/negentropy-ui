<script lang="ts">
  import {
    MenuItem as MenuItemPrimitive,
    type MenuItemProps,
    type MenuItemState,
  } from "@ui-sdk/svelte/menu"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", MenuItemState> & MenuItemProps = $props()
</script>

<MenuItemPrimitive
  class={cn(
    "relative row cursor-default ycenter gap-sm radius-md px-sm py-xs text-sm text-primary select-none icon",
    className,
  )}
  {...rest}
/>