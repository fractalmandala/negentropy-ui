<script lang="ts">
  import {
    CarouselNext as CarouselNextPrimitive,
    type CarouselControlProps,
    type CarouselNextState,
  } from "@ui-sdk/svelte/carousel"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"
  import { defineVariants } from "#lib/utils/variants"

  const styles = defineVariants({
    base: "inline-flex h-lg square shrink-0 ycenter xcenter radius-md icon",
    variants: {
      variant: {
        outline:
          "border bg-surface text-primary",
        ghost: "text-primary hover-bg-panel",
        solid:
          "themed hover-bg-theme",
      },
    },
    defaults: { variant: "outline" },
  })

  let {
    variant = "outline",
    class: className,
    ...rest
  }: PartProps<"button", CarouselNextState> &
    CarouselControlProps & {
      variant?: "outline" | "ghost" | "solid"
    } = $props()
</script>

<CarouselNextPrimitive class={cn(styles({ variant }), className)} {...rest} />