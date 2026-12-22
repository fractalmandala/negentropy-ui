<script lang="ts">
  import {
    TriggerMenuContent as TriggerMenuContentPrimitive,
    type TriggerMenuContentProps,
    type TriggerMenuContentState,
  } from "@ui-sdk/svelte/trigger-menu"
  import type { PartProps, PopupContainer } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", TriggerMenuContentState> &
    TriggerMenuContentProps & {
      container?: PopupContainer
    } = $props()
</script>

<TriggerMenuContentPrimitive
  class={cn(
    "z-modal overflow-hidden radius-bs border bg-surface text-primary shad-lg",
    className,
  )}
  {...rest}
/>