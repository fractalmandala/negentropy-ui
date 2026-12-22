<script lang="ts">
  import {
    AccordionPanel as AccordionPanelPrimitive,
    type AccordionPanelProps,
    type AccordionPanelState,
  } from "@ui-sdk/svelte/accordion"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", AccordionPanelState> & AccordionPanelProps = $props()
</script>

<AccordionPanelPrimitive
  class={cn(
    "overflow-hidden text-md text-muted",
    className,
  )}
  {...rest}
/>