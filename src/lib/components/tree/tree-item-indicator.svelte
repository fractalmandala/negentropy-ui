<script lang="ts">
  import {
    TreeItemIndicator as TreeItemIndicatorPrimitive,
    type TreeItemPartProps,
    type TreeItemState,
  } from "@ui-sdk/svelte/tree"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"span", TreeItemState> & TreeItemPartProps = $props()
</script>

<TreeItemIndicatorPrimitive
  class={cn(
    "relative inline-grid h-xs square shrink-0 pointer center text-muted",
    className,
  )}
  {...rest}
/>