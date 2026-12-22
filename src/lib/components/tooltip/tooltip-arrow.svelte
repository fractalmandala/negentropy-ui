<script lang="ts">
  import { TooltipArrow as TooltipArrowPrimitive, type TooltipArrowState } from "@ui-sdk/svelte/tooltip"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", TooltipArrowState> = $props()
</script>

<TooltipArrowPrimitive
  class={cn(
    "pointer-none absolute size-2 rotate-45 border bg-panel",
    className,
  )}
  {...rest}
/>