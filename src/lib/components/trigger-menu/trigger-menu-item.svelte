<script lang="ts">
  import {
    TriggerMenuItem as TriggerMenuItemPrimitive,
    type TriggerMenuItemProps,
    type TriggerMenuItemState,
  } from "@ui-sdk/svelte/trigger-menu"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", TriggerMenuItemState> & TriggerMenuItemProps = $props()
</script>

<TriggerMenuItemPrimitive
  class={cn(
    "row cursor-default ycenter gap-sm radius-md px-sm py-xs text-sm text-primary select-none icon",
    className,
  )}
  {...rest}
/>