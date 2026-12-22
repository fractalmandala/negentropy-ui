<script lang="ts">
  import {
    ScrollAreaScrollToEnd as ScrollAreaScrollToEndPrimitive,
    type ScrollAreaScrollToEndState,
  } from "@ui-sdk/svelte/scroll-area"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"button", ScrollAreaScrollToEndState> = $props()
</script>

<ScrollAreaScrollToEndPrimitive
  class={cn(
    "pointer-none absolute mx-auto wmax radius-full border bg-surface px-md py-xs text-sm weight-500 text-primary opacity-0 shad-lg",
    className,
  )}
  {...rest}
/>