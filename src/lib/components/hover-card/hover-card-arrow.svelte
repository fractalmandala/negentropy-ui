<script lang="ts">
  import { HoverCardArrow as HoverCardArrowPrimitive, type HoverCardArrowState } from "@ui-sdk/svelte/hover-card"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", HoverCardArrowState> = $props()
</script>

<HoverCardArrowPrimitive
  class={cn(
    "size-2 rotate-45 border bg-surface",
    className,
  )}
  {...rest}
/>