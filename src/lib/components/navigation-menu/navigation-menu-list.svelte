<script lang="ts">
  import {
    NavigationMenuList as NavigationMenuListPrimitive,
    type NavigationMenuListState,
  } from "@ui-sdk/svelte/navigation-menu"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"ul", NavigationMenuListState> = $props()
</script>

<NavigationMenuListPrimitive
  class={cn(
    "row wrap ycenter gap-xs",
    className,
  )}
  {...rest}
/>