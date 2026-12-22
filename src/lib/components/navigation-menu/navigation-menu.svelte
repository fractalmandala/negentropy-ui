<script lang="ts">
  import {
    NavigationMenu as NavigationMenuPrimitive,
    type NavigationMenuOptions,
    type NavigationMenuState,
  } from "@ui-sdk/svelte/navigation-menu"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    value = $bindable(),
    class: className,
    ...rest
  }: PartProps<"nav", NavigationMenuState> & NavigationMenuOptions = $props()
</script>

<NavigationMenuPrimitive
  bind:value={value}
  class={cn(
    "relative row wmax ycenter radius-bs border bg-surface pad-xs shad-sm",
    className,
  )}
  {...rest}
/>