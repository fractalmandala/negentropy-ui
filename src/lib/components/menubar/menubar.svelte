<script lang="ts">
  import {
    Menubar as MenubarPrimitive,
    type MenubarOptions,
    type MenubarState,
  } from "@ui-sdk/svelte/menubar"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", MenubarState> & MenubarOptions = $props()
</script>

<MenubarPrimitive
  class={cn(
    "row wmax ycenter gap-xs radius-bs border bg-surface pad-xs",
    className,
  )}
  {...rest}
/>