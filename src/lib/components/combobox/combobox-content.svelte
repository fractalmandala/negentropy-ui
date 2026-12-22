<script lang="ts">
  import {
    ComboboxContent as ComboboxContentPrimitive,
    type ComboboxContentProps,
    type ComboboxContentState,
  } from "@ui-sdk/svelte/combobox"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", ComboboxContentState> & ComboboxContentProps = $props()
</script>

<ComboboxContentPrimitive
  class={cn(
    "z-modal scroll-pad-sm scroll-y overscroll-contain radius-bs border bg-surface pad-xs text-primary shad-lg",
    className,
  )}
  {...rest}
/>