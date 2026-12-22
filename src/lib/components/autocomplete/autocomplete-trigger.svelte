<script lang="ts">
  import {
    AutocompleteTrigger as AutocompleteTriggerPrimitive,
    type AutocompleteTriggerState,
  } from "@ui-sdk/svelte/autocomplete"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"button", AutocompleteTriggerState> = $props()
</script>

<AutocompleteTriggerPrimitive
  class={cn(
    "inline-flex h-lg square shrink-0 ycenter xcenter radius-md border bg-surface text-muted hover-bg-panel hover-text-primary icon",
    className,
  )}
  {...rest}
/>