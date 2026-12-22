<script lang="ts">
  import { MeterLabel as MeterLabelPrimitive, type MeterState } from "@ui-sdk/svelte/meter"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"span", MeterState> = $props()
</script>

<MeterLabelPrimitive
  class={cn("text-md weight-500 text-primary", className)}
  {...rest}
/>