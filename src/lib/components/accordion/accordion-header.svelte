<script lang="ts">
  import {
    AccordionHeader as AccordionHeaderPrimitive,
    type AccordionHeaderProps,
    type AccordionHeaderState,
  } from "@ui-sdk/svelte/accordion"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"h3", AccordionHeaderState> & AccordionHeaderProps = $props()
</script>

<AccordionHeaderPrimitive class={cn("row text-bs weight-400", className)} {...rest} />