<script lang="ts">
  import { ComboboxChips as ComboboxChipsPrimitive } from "@ui-sdk/svelte/combobox"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"div"> = $props()
</script>

<ComboboxChipsPrimitive
  class={cn(
    "row wfull wrap ycenter gap-xs radius-md border bg-surface pad-xs",
    className,
  )}
  {...rest}
/>