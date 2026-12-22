<script lang="ts">
  import { ComboboxInput as ComboboxInputPrimitive, type ComboboxInputState } from "@ui-sdk/svelte/combobox"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"input", ComboboxInputState> = $props()
</script>

<ComboboxInputPrimitive
  class={cn(
    "h-lg wfull min0 grow radius-md border bg-surface px-md text-md text-primary placeholder-muted",
    className,
  )}
  {...rest}
/>