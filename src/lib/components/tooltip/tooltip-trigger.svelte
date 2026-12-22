<script lang="ts">
  import {
    TooltipTrigger as TooltipTriggerPrimitive,
    type TooltipTriggerProps,
    type TooltipTriggerState,
  } from "@ui-sdk/svelte/tooltip"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"
  import { defineVariants } from "#lib/utils/variants"

  const styles = defineVariants({
    base: "inline-flex shrink-0 ycenter xcenter gap-sm radius-md weight-500 nowrap icon",
    variants: {
      tone: {
        solid: "themed hover-bg-theme",
        outline: "border border-strong text-primary",
        ghost: "text-primary hover-bg-panel",
      },
      size: {
        sm: "h-lg px-md text-md",
        md: "h-lg px-bs text-md",
        lg: "h-xl px-lg text-bs",
        icon: "h-lg w-9",
      },
    },
    defaults: { tone: "outline", size: "md" },
  })

  let {
    tone = "outline",
    size = "md",
    class: className,
    ...rest
  }: PartProps<"button", TooltipTriggerState> &
    TooltipTriggerProps & {
      tone?: "solid" | "outline" | "ghost"
      size?: "sm" | "md" | "lg" | "icon"
    } = $props()
</script>

<TooltipTriggerPrimitive class={cn(styles({ tone, size }), className)} {...rest} />