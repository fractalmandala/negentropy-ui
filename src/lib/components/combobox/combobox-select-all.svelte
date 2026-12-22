<script lang="ts">
  import { ComboboxSelectAll as ComboboxSelectAllPrimitive, type ComboboxSelectAllState } from "@ui-sdk/svelte/combobox"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"div", ComboboxSelectAllState> = $props()
</script>

<ComboboxSelectAllPrimitive
  class={cn(
    "relative row cursor-default ycenter gap-sm radius-sm py-xs pr-xl pl-sm text-sm weight-500 text-primary select-none icon icon-sm",
    className,
  )}
  {...rest}
/>