<script lang="ts">
  import {
    TreeItemLabel as TreeItemLabelPrimitive,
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

<TreeItemLabelPrimitive
  class={cn(
    "row h-lg min0 cursor-default ycenter gap-sm radius-sm pr-sm text-md nowrap select-none",
    className,
  )}
  {...rest}
/>