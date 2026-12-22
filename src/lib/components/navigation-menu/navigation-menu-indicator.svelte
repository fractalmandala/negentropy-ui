<script lang="ts">
  import {
    NavigationMenuIndicator as NavigationMenuIndicatorPrimitive,
    type NavigationMenuIndicatorState,
  } from "@ui-sdk/svelte/navigation-menu"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", NavigationMenuIndicatorState> = $props()
</script>

<NavigationMenuIndicatorPrimitive
  class={cn(
    "themed absolute radius-full opacity-0",
    className,
  )}
  {...rest}
/>