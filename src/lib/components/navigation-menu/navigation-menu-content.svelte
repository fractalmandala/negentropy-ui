<script lang="ts">
  import {
    NavigationMenuContent as NavigationMenuContentPrimitive,
    type NavigationMenuContentProps,
    type NavigationMenuContentState,
  } from "@ui-sdk/svelte/navigation-menu"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", NavigationMenuContentState> & NavigationMenuContentProps = $props()
</script>

<NavigationMenuContentPrimitive
  class={cn(
    "z-modal scroll-y radius-bs border bg-surface pad-xs text-primary shad-lg",
    className,
  )}
  {...rest}
/>