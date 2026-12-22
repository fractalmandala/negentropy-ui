<script lang="ts">
  import {
    MenuCheckboxItem as MenuCheckboxItemPrimitive,
    type MenuCheckboxItemProps,
    type MenuCheckboxItemState,
  } from "@ui-sdk/svelte/menu"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    checked = $bindable(),
    class: className,
    ...rest
  }: PartProps<"div", MenuCheckboxItemState> & MenuCheckboxItemProps = $props()
</script>

<MenuCheckboxItemPrimitive
  bind:checked={checked}
  class={cn(
    "relative row cursor-default ycenter gap-sm radius-md py-xs pr-sm pl-lg text-sm text-primary select-none icon",
    className,
  )}
  {...rest}
/>