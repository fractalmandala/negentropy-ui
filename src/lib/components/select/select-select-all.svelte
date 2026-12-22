<script lang="ts">
  import { SelectSelectAll as SelectSelectAllPrimitive, type SelectSelectAllState } from "@ui-sdk/svelte/select"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"div", SelectSelectAllState> = $props()
</script>

<SelectSelectAllPrimitive
  class={cn(
    "relative row cursor-default ycenter gap-sm radius-sm py-xs pr-xl pl-sm text-sm weight-500 text-primary select-none icon icon-sm",
    className,
  )}
  {...rest}
/>