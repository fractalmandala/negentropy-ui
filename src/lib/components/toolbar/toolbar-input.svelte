<script lang="ts">
  import {
    ToolbarInput as ToolbarInputPrimitive,
    type ToolbarInputProps,
    type ToolbarInputState,
  } from "@ui-sdk/svelte/toolbar"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"input", ToolbarInputState> & ToolbarInputProps = $props()
</script>

<ToolbarInputPrimitive
  class={cn(
    "h-lg shrink-0 radius-md border bg px-sm text-md text-primary placeholder-faint hover-border-strong",
    className,
  )}
  {...rest}
/>