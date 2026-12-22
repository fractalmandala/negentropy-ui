<script lang="ts">
  import {
    AutocompleteContent as AutocompleteContentPrimitive,
    type AutocompleteContentProps,
    type AutocompleteContentState,
  } from "@ui-sdk/svelte/autocomplete"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", AutocompleteContentState> & AutocompleteContentProps = $props()
</script>

<AutocompleteContentPrimitive
  class={cn(
    "z-modal scroll-pad-sm scroll-y overscroll-contain radius-bs border bg-surface pad-xs text-primary shad-lg",
    className,
  )}
  {...rest}
/>