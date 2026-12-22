<script lang="ts">
  import {
    AccordionTrigger as AccordionTriggerPrimitive,
    type AccordionTriggerProps,
    type AccordionTriggerState,
  } from "@ui-sdk/svelte/accordion"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"button", AccordionTriggerState> & AccordionTriggerProps = $props()
</script>

<AccordionTriggerPrimitive
  class={cn(
    "row grow ycenter gap-sm radius-sm px-xs py-md ta-l text-md weight-500 text-primary hover-text-theme",
    className,
  )}
  {...rest}
/>