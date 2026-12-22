<script lang="ts">
  import {
    NumberInputGroup as NumberInputGroupPrimitive,
    type NumberInputState,
  } from "@ui-sdk/svelte/number-input"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"
  import { defineVariants } from "#lib/utils/variants"

  const styles = defineVariants({
    base: "row wfull ycenter radius-md border bg-surface pad-xs field-ring",
    variants: {
      size: { sm: "h-lg", md: "h-lg", lg: "h-xl" },
    },
    defaults: { size: "md" },
  })

  let {
    size = "md",
    class: className,
    ...rest
  }: PartProps<"div", NumberInputState> & {
    /** Height of the field box. Its control and step buttons fill it. */
    size?: "sm" | "md" | "lg"
  } = $props()
</script>

<NumberInputGroupPrimitive
  data-size={size}
  class={cn(styles({ size }), className)}
  {...rest}
/>