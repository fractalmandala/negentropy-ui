<script lang="ts">
  import {
    ComboboxItemIndicator as ComboboxItemIndicatorPrimitive,
    type ComboboxItemIndicatorProps,
    type ComboboxItemIndicatorState,
  } from "@ui-sdk/svelte/combobox"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"span", ComboboxItemIndicatorState> & ComboboxItemIndicatorProps = $props()
</script>

<ComboboxItemIndicatorPrimitive
  class={cn("absolute row ycenter xcenter text-theme icon-sm", className)}
  {...rest}
/>