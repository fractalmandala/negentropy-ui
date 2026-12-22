<script lang="ts">
  import { PaginationLink as PaginationLinkPrimitive, type PaginationLinkProps, type PaginationLinkState } from "@ui-sdk/svelte/pagination"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"
  import { defineVariants } from "#lib/utils/variants"

  const styles = defineVariants({
    base: "inline-flex h-lg ycenter xcenter radius-md px-sm text-md weight-500 tabular-nums",
    variants: {
      variant: {
        soft: "text-muted hover-bg-panel hover-text-primary",
        solid: "text-muted hover-bg-panel hover-text-primary",
        outline: "border text-muted hover-bg-panel hover-text-primary",
      },
    },
    defaults: { variant: "soft" },
  })

  let { variant = "soft", class: className, ...rest }:
    PartProps<"a", PaginationLinkState> & PaginationLinkProps & {
      variant?: "soft" | "solid" | "outline"
    } = $props()
</script>

<PaginationLinkPrimitive
  data-variant={variant}
  class={cn(styles({ variant }), className)}
  {...rest}
/>