<script lang="ts">
  import {
    Toolbar as ToolbarPrimitive,
    type ToolbarOptions,
    type ToolbarState,
  } from "@ui-sdk/svelte/toolbar"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", ToolbarState> & ToolbarOptions = $props()
</script>

<ToolbarPrimitive
  class={cn(
    "inline-flex wmax wfull wrap ycenter gap-xs radius-bs border bg-surface pad-xs",
    className,
  )}
  {...rest}
/>