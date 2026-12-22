<script lang="ts">
  import { DrawerHandle as DrawerHandlePrimitive, type DrawerHandleState } from "@ui-sdk/svelte/drawer"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"button", DrawerHandleState> = $props()
</script>

<DrawerHandlePrimitive
  class={cn(
    "box mx-auto shrink-0 cursor-default ycenter gap-xs radius-md border-none px-md py-xs text-sm text-muted tabular-nums",
    className,
  )}
  {...rest}
/>