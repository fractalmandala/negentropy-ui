<script lang="ts">
  import { SelectGroupLabel as SelectGroupLabelPrimitive } from "@ui-sdk/svelte/select"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"div"> = $props()
</script>

<SelectGroupLabelPrimitive
  class={cn("px-sm py-xs text-sm weight-500 text-faint", className)}
  {...rest}
/>