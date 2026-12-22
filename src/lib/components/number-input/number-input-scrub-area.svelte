<script lang="ts">
  import {
    NumberInputScrubArea as NumberInputScrubAreaPrimitive,
    type NumberInputScrubAreaProps,
    type NumberInputState,
  } from "@ui-sdk/svelte/number-input"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"span", NumberInputState> & NumberInputScrubAreaProps = $props()
</script>

<NumberInputScrubAreaPrimitive
  class={cn(
    "inline-flex ycenter gap-sm text-sm text-muted select-none",
    className,
  )}
  {...rest}
/>