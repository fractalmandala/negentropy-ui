<script lang="ts">
  import {
    ToolbarSeparator as ToolbarSeparatorPrimitive,
    type ToolbarSeparatorState,
  } from "@ui-sdk/svelte/toolbar"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"div", ToolbarSeparatorState> = $props()
</script>

<ToolbarSeparatorPrimitive
  class={cn(
    "shrink-0 bg-line",
    className,
  )}
  {...rest}
/>