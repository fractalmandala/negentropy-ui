<script lang="ts">
  import {
    SelectItem as SelectItemPrimitive,
    type SelectItemProps,
    type SelectItemState,
  } from "@ui-sdk/svelte/select"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", SelectItemState> & SelectItemProps<any> = $props()
</script>

<SelectItemPrimitive
  class={cn(
    "relative row cursor-default ycenter gap-sm radius-sm py-xs pr-xl pl-sm text-md text-primary select-none",
    className,
  )}
  {...rest}
/>