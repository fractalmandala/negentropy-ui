<script lang="ts">
  import {
    NumberInputDecrement as NumberInputDecrementPrimitive,
    type NumberInputButtonProps,
    type NumberInputButtonState,
  } from "@ui-sdk/svelte/number-input"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"button", NumberInputButtonState> & NumberInputButtonProps = $props()
</script>

<NumberInputDecrementPrimitive
  class={cn(
    "inline-flex hfull square shrink-0 ycenter xcenter radius-sm text-muted select-none hover-bg-panel hover-text-primary icon-sm",
    className,
  )}
  {...rest}
/>