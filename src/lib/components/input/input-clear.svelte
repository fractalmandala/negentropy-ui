<script lang="ts">
  import {
    InputClear as InputClearPrimitive,
    type InputGroupState,
  } from "@ui-sdk/svelte/input"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"button", InputGroupState> = $props()
</script>

<InputClearPrimitive
  class={cn(
    "inline-flex h-md square shrink-0 ycenter xcenter radius-sm text-muted hover-bg-panel hover-text-primary icon-sm",
    className,
  )}
  {...rest}
/>