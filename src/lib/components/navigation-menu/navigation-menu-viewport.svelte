<script lang="ts">
  import {
    NavigationMenuViewport as NavigationMenuViewportPrimitive,
    type NavigationMenuViewportProps,
    type NavigationMenuViewportState,
  } from "@ui-sdk/svelte/navigation-menu"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", NavigationMenuViewportState> & NavigationMenuViewportProps = $props()
</script>

<NavigationMenuViewportPrimitive
  class={cn(
    "z-modal overflow-hidden radius-bs border bg-surface text-primary shad-lg",
    className,
  )}
  {...rest}
/>