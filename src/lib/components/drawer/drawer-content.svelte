<script lang="ts">
  import {
    DrawerContent as DrawerContentPrimitive,
    type DrawerContentProps,
    type DrawerContentState,
  } from "@ui-sdk/svelte/drawer"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", DrawerContentState> & DrawerContentProps = $props()
</script>

<DrawerContentPrimitive
  class={cn(
    "box relative wfull gap-bs border bg-surface text-primary shad-2xl",
    className,
  )}
  {...rest}
/>