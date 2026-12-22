<script lang="ts">
  import {
    PopoverContent as PopoverContentPrimitive,
    type PopoverContentProps,
    type PopoverContentState,
  } from "@ui-sdk/svelte/popover"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", PopoverContentState> & PopoverContentProps = $props()
</script>

<PopoverContentPrimitive
  class={cn(
    "box z-modal w-72 max-w-view gap-md radius-bs border bg-surface pad-bs text-md text-primary shad-lg",
    className,
  )}
  {...rest}
/>