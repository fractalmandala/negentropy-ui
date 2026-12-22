<script lang="ts">
  import {
    AutocompleteList as AutocompleteListPrimitive,
    type AutocompleteContentState,
  } from "@ui-sdk/svelte/autocomplete"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"div", AutocompleteContentState> = $props()
</script>

<AutocompleteListPrimitive
  class={cn("hmin0 grow scroll-pad-sm scroll-y overscroll-contain focus-none", className)}
  {...rest}
/>