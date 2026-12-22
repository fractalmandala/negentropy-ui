<script lang="ts">
  import { SelectInput as SelectInputPrimitive, type SelectInputState } from "@ui-sdk/svelte/select"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"input", SelectInputState> = $props()
</script>

<SelectInputPrimitive
  class={cn(
    "h-lg wfull shrink-0 radius-md border bg-panel px-sm text-md text-primary placeholder-muted",
    className,
  )}
  {...rest}
/>