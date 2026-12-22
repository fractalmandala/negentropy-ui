<script lang="ts">
  import {
    AccordionItem as AccordionItemPrimitive,
    type AccordionItemProps,
    type AccordionItemState,
  } from "@ui-sdk/svelte/accordion"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", AccordionItemState> & AccordionItemProps = $props()
</script>

<AccordionItemPrimitive
  class={cn(
    className,
  )}
  {...rest}
/>