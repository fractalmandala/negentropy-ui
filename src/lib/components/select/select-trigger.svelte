<script lang="ts">
  import {
    SelectTrigger as SelectTriggerPrimitive,
    type SelectTriggerProps,
    type SelectTriggerState,
  } from "@ui-sdk/svelte/select"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"
  import { defineVariants } from "#lib/utils/variants"

  const styles = defineVariants({
    base: "inline-flex wfull ycenter xbetween gap-sm radius-md border bg-surface weight-400 text-primary icon",
    variants: {
      size: {
        sm: "h-lg px-sm text-md icon-sm",
        md: "h-lg px-md text-sm icon",
        lg: "h-xl px-bs text-bs icon",
      },
    },
    defaults: { size: "md" },
  })

  let {
    size = "md",
    class: className,
    ...rest
  }: PartProps<"button", SelectTriggerState> &
    SelectTriggerProps & {
      size?: "sm" | "md" | "lg"
    } = $props()
</script>

<SelectTriggerPrimitive class={cn(styles({ size }), className)} {...rest} />