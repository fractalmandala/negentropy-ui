<script lang="ts">
  import {
    RadioIndicator as RadioIndicatorPrimitive,
    type RadioIndicatorProps,
    type RadioIndicatorState,
  } from "@ui-sdk/svelte/radio"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"span", RadioIndicatorState> & RadioIndicatorProps = $props()
</script>

<RadioIndicatorPrimitive
  class={cn(
    "themed block radius-full",
    className,
  )}
  {...rest}
/>