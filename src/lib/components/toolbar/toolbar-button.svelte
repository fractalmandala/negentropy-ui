<script lang="ts">
  import {
    ToolbarButton as ToolbarButtonPrimitive,
    type ToolbarButtonProps,
    type ToolbarButtonState,
  } from "@ui-sdk/svelte/toolbar"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"button", ToolbarButtonState> & ToolbarButtonProps = $props()
</script>

<ToolbarButtonPrimitive
  class={cn(
    "inline-flex h-lg shrink-0 ycenter xcenter gap-xs radius-md px-sm text-sm weight-500 text-primary hover-bg-panel icon",
    className,
  )}
  {...rest}
/>