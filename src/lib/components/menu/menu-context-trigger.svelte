<script lang="ts">
  import {
    MenuContextTrigger as MenuContextTriggerPrimitive,
    type MenuContextTriggerProps,
    type MenuContextTriggerState,
  } from "@ui-sdk/svelte/menu"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", MenuContextTriggerState> & MenuContextTriggerProps = $props()
</script>

<MenuContextTriggerPrimitive
  class={cn(
    "grid wfull measure-sm cursor-default center radius-bs border border-dashed bg-surface px-bs ta-c text-md text-muted select-none",
    className,
  )}
  {...rest}
/>