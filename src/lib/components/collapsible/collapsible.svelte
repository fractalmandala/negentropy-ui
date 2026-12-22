<script lang="ts">
  import {
    Collapsible as CollapsiblePrimitive,
    type CollapsibleOptions,
    type CollapsibleState,
  } from "@ui-sdk/svelte/collapsible"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"
  import { defineVariants } from "#lib/utils/variants"

  const styles = defineVariants({
    base: "box wfull gap-sm",
    variants: {
      variant: {
        plain: "",
        card: "radius-bs border bg-surface pad-md",
      },
    },
    defaults: { variant: "plain" },
  })

  let {
    open = $bindable(),
    variant = "plain",
    class: className,
    ...rest
  }: PartProps<"div", CollapsibleState> &
    CollapsibleOptions & {
      /** Bare disclosure, or a bordered surface around it. */
      variant?: "plain" | "card"
    } = $props()
</script>

<CollapsiblePrimitive
  bind:open={open}
  data-variant={variant}
  class={cn(styles({ variant }), className)}
  {...rest}
/>