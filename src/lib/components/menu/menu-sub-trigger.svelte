<script lang="ts">
  import {
    MenuSubTrigger as MenuSubTriggerPrimitive,
    type MenuSubTriggerProps,
    type MenuTriggerState,
  } from "@ui-sdk/svelte/menu"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", MenuTriggerState> & MenuSubTriggerProps = $props()
</script>

<MenuSubTriggerPrimitive
  class={cn(
    "relative row cursor-default ycenter gap-sm radius-md px-sm py-xs text-sm text-primary select-none icon",
    className,
  )}
  {...rest}
/>