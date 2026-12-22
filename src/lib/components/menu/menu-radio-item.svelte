<script lang="ts">
  import {
    MenuRadioItem as MenuRadioItemPrimitive,
    type MenuRadioItemProps,
    type MenuRadioItemState,
  } from "@ui-sdk/svelte/menu"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", MenuRadioItemState> & MenuRadioItemProps = $props()
</script>

<MenuRadioItemPrimitive
  class={cn(
    "relative row cursor-default ycenter gap-sm radius-md py-xs pr-sm pl-lg text-sm text-primary select-none icon",
    className,
  )}
  {...rest}
/>