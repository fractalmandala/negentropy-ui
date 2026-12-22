<script lang="ts">
  import {
    AutocompleteStatus as AutocompleteStatusPrimitive,
    type AutocompleteStatusState,
  } from "@ui-sdk/svelte/autocomplete"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"div", AutocompleteStatusState> = $props()
</script>

<AutocompleteStatusPrimitive
  class={cn("shrink-0 bt px-sm pt-xs pb-xs text-sm text-muted", className)}
  {...rest}
/>