<script lang="ts">
  import { ComboboxLabel as ComboboxLabelPrimitive } from "@ui-sdk/svelte/combobox"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"label"> = $props()
</script>

<ComboboxLabelPrimitive
  class={cn("text-md weight-500 text-primary", className)}
  {...rest}
/>