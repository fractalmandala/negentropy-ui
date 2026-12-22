<script lang="ts">
  import { FieldControl as FieldControlPrimitive, type FieldState } from "@ui-sdk/svelte/field"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"input", FieldState> = $props()
</script>

<FieldControlPrimitive
  class={cn(
    "h-lg wfull min0 radius-md border bg-surface px-md text-md text-primary",
    className,
  )}
  {...rest}
/>