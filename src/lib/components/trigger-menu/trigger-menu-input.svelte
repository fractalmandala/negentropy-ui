<script lang="ts">
  import {
    TriggerMenuInput as TriggerMenuInputPrimitive,
    type TriggerMenuInputState,
  } from "@ui-sdk/svelte/trigger-menu"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"textarea", TriggerMenuInputState> = $props()
</script>

<TriggerMenuInputPrimitive
  class={cn(
    "min-h-20 wfull radius-md border bg-surface px-md py-sm text-md text-primary shad-sm placeholder-faint hover-border-strong",
    className,
  )}
  {...rest}
/>