<script lang="ts">
  import { FieldLegend as FieldLegendPrimitive, type FieldSetState } from "@ui-sdk/svelte/field"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"legend", FieldSetState> = $props()
</script>

<FieldLegendPrimitive
  class={cn("mb-xs pad-none text-bs weight-600 text-primary", className)}
  {...rest}
/>