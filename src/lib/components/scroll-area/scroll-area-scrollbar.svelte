<script lang="ts">
  import {
    ScrollAreaScrollbar as ScrollAreaScrollbarPrimitive,
    type ScrollAreaScrollbarProps,
    type ScrollAreaScrollbarState,
  } from "@ui-sdk/svelte/scroll-area"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", ScrollAreaScrollbarState> & ScrollAreaScrollbarProps = $props()
</script>

<ScrollAreaScrollbarPrimitive
  class={cn(
    "row pad-xs opacity-0",
    className,
  )}
  {...rest}
/>