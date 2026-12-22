<script lang="ts">
  import { PopoverArrow as PopoverArrowPrimitive, type PopoverArrowState } from "@ui-sdk/svelte/popover"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", PopoverArrowState> = $props()
</script>

<PopoverArrowPrimitive
  class={cn(
    "pointer-none absolute size-2 rotate-45 border bg-surface",
    className,
  )}
  {...rest}
/>