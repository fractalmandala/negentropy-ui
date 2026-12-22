<script lang="ts">
  import { ComboboxStatus as ComboboxStatusPrimitive, type ComboboxStatusState } from "@ui-sdk/svelte/combobox"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"div", ComboboxStatusState> = $props()
</script>

<ComboboxStatusPrimitive
  class={cn("shrink-0 bt px-sm pt-xs pb-xs text-sm text-muted", className)}
  {...rest}
/>