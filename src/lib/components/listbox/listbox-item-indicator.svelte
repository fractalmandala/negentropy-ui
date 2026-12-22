<script lang="ts">
  import {
    ListboxItemIndicator as ListboxItemIndicatorPrimitive,
    type ListboxItemIndicatorProps,
    type ListboxItemIndicatorState,
  } from "@ui-sdk/svelte/listbox"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"span", ListboxItemIndicatorState> & ListboxItemIndicatorProps = $props()
</script>

<ListboxItemIndicatorPrimitive
  class={cn("absolute row ycenter xcenter text-theme icon-sm", className)}
  {...rest}
/>