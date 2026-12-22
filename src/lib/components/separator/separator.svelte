<script lang="ts">
  import {
    Separator as SeparatorPrimitive,
    type SeparatorOptions,
    type SeparatorState,
  } from "@ui-sdk/svelte/separator"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"
  import { defineVariants } from "#lib/utils/variants"

  const styles = defineVariants({
    base: "shrink-0",
    variants: {
      variant: {
        solid: "bg-line",
        dashed: "",
      },
    },
    defaults: { variant: "solid" },
  })

  let {
    variant = "solid",
    class: className,
    ...rest
  }: PartProps<"div", SeparatorState> &
    SeparatorOptions & {
      /** A filled line, or a dashed one. */
      variant?: "solid" | "dashed"
    } = $props()
</script>

<SeparatorPrimitive data-variant={variant} class={cn(styles({ variant }), className)} {...rest} />