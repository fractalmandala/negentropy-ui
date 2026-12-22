<script lang="ts">
  import {
    MenuContent as MenuContentPrimitive,
    type MenuContentProps,
    type MenuContentState,
  } from "@ui-sdk/svelte/menu"
  import type { PartProps, PopupContainer } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", MenuContentState> &
    MenuContentProps & {
      container?: PopupContainer
    } = $props()
</script>

<MenuContentPrimitive
  class={cn(
    "z-modal scroll-y radius-bs border bg-surface pad-xs text-primary shad-lg",
    className,
  )}
  {...rest}
/>