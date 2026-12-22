<script lang="ts">
  import {
    CheckboxIndicator as CheckboxIndicatorPrimitive,
    type CheckboxIndicatorProps,
    type CheckboxIndicatorState,
  } from "@ui-sdk/svelte/checkbox"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"span", CheckboxIndicatorState> & CheckboxIndicatorProps = $props()
</script>

<CheckboxIndicatorPrimitive
  class={cn(
    "grid center",
    className,
  )}
  {...rest}
/>