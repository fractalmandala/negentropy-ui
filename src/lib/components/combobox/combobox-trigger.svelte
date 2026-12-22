<script lang="ts">
  import { ComboboxTrigger as ComboboxTriggerPrimitive, type ComboboxTriggerState } from "@ui-sdk/svelte/combobox"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"button", ComboboxTriggerState> = $props()
</script>

<ComboboxTriggerPrimitive
  class={cn(
    "inline-flex h-lg square shrink-0 ycenter xcenter radius-md border bg-surface text-muted hover-bg-panel hover-text-primary icon",
    className,
  )}
  {...rest}
/>