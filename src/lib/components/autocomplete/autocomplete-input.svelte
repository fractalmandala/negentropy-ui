<script lang="ts">
  import {
    AutocompleteInput as AutocompleteInputPrimitive,
    type AutocompleteInputState,
  } from "@ui-sdk/svelte/autocomplete"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"input", AutocompleteInputState> = $props()
</script>

<AutocompleteInputPrimitive
  class={cn(
    "h-lg wfull min0 grow radius-md border bg-surface px-md text-md text-primary placeholder-muted",
    className,
  )}
  {...rest}
/>