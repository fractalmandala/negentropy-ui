<script lang="ts">
  import { FieldLabel as FieldLabelPrimitive, type FieldState } from "@ui-sdk/svelte/field"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"label", FieldState> = $props()
</script>

<FieldLabelPrimitive
  class={cn(
    "text-sm weight-500 text-primary",
    className,
  )}
  {...rest}
/>