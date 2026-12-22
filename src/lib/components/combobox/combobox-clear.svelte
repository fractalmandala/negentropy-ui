<script lang="ts">
  import {
    ComboboxClear as ComboboxClearPrimitive,
    type ComboboxClearProps,
    type ComboboxClearState,
  } from "@ui-sdk/svelte/combobox"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"button", ComboboxClearState> & ComboboxClearProps = $props()
</script>

<ComboboxClearPrimitive
  class={cn(
    "inline-flex h-md square shrink-0 ycenter xcenter radius-sm text-muted hover-bg-panel hover-text-primary icon-sm",
    className,
  )}
  {...rest}
/>