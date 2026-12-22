<script lang="ts">
  import {
    NavigationMenuTrigger as NavigationMenuTriggerPrimitive,
    type NavigationMenuTriggerProps,
    type NavigationMenuTriggerState,
  } from "@ui-sdk/svelte/navigation-menu"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"button", NavigationMenuTriggerState> & NavigationMenuTriggerProps = $props()
</script>

<NavigationMenuTriggerPrimitive
  class={cn(
    "inline-flex h-lg ycenter xcenter gap-xs radius-md px-sm text-md weight-500 nowrap text-primary hover-bg-panel",
    "icon",
    className,
  )}
  {...rest}
/>