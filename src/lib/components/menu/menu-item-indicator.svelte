<script lang="ts">
  import {
    MenuItemIndicator as MenuItemIndicatorPrimitive,
    type MenuItemIndicatorProps,
    type MenuItemIndicatorState,
  } from "@ui-sdk/svelte/menu"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"span", MenuItemIndicatorState> & MenuItemIndicatorProps = $props()
</script>

<MenuItemIndicatorPrimitive
  class={cn(
    "absolute row ycenter xcenter text-theme",
    className,
  )}
  {...rest}
/>