<script lang="ts">
  import {
    NumberInputControl as NumberInputControlPrimitive,
    type NumberInputState,
  } from "@ui-sdk/svelte/number-input"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"input", NumberInputState> = $props()
</script>

<NumberInputControlPrimitive
  class={cn(
    "hfull min0 grow px-sm ta-c text-md weight-500 text-primary tabular-nums",
    className,
  )}
  {...rest}
/>