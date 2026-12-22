<script lang="ts">
  import {
    AutocompleteClear as AutocompleteClearPrimitive,
    type AutocompleteClearProps,
    type AutocompleteClearState,
  } from "@ui-sdk/svelte/autocomplete"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"button", AutocompleteClearState> & AutocompleteClearProps = $props()
</script>

<AutocompleteClearPrimitive
  class={cn(
    "inline-flex h-md square shrink-0 ycenter xcenter radius-sm text-muted hover-bg-panel hover-text-primary icon-sm",
    className,
  )}
  {...rest}
/>