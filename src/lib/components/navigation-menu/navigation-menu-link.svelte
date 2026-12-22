<script lang="ts">
  import {
    NavigationMenuLink as NavigationMenuLinkPrimitive,
    type NavigationMenuLinkProps,
    type NavigationMenuLinkState,
  } from "@ui-sdk/svelte/navigation-menu"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"a", NavigationMenuLinkState> & NavigationMenuLinkProps = $props()
</script>

<NavigationMenuLinkPrimitive
  class={cn(
    "row ycenter gap-sm radius-md px-sm py-xs text-sm weight-500 text-primary hover-bg-panel icon",
    className,
  )}
  {...rest}
/>