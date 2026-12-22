<script lang="ts">
  import {
    AutocompleteEmpty as AutocompleteEmptyPrimitive,
    type AutocompleteEmptyState,
  } from "@ui-sdk/svelte/autocomplete"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"div", AutocompleteEmptyState> = $props()
</script>

<AutocompleteEmptyPrimitive
  class={cn("px-sm py-lg ta-c text-md text-muted", className)}
  {...rest}
/>