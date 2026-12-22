<script lang="ts">
  import {
    TreeItemCheckbox as TreeItemCheckboxPrimitive,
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

<TreeItemCheckboxPrimitive
  class={cn(
    "relative inline-grid h-xs square shrink-0 pointer center radius-xs bg-surface text-on-theme",
    className,
  )}
  {...rest}
/>