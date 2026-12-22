<script lang="ts">
  import { ComboboxChipRemove as ComboboxChipRemovePrimitive, type ComboboxClearState } from "@ui-sdk/svelte/combobox"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"button", ComboboxClearState> = $props()
</script>

<ComboboxChipRemovePrimitive
  class={cn(
    "inline-flex h-xs square ycenter xcenter radius-xs text-muted hover-bg-line hover-text-primary icon-sm",
    className,
  )}
  {...rest}
/>