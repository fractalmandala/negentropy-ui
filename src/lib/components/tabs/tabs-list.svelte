<script lang="ts">
  import { TabsList as TabsListPrimitive, type TabsListState } from "@ui-sdk/svelte/tabs"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"
  import { defineVariants } from "#lib/utils/variants"

  const styles = defineVariants({
    base: "relative row ycenter gap-xs",
    variants: {
      variant: {
        underline:
          "bb",
        pills: "radius-bs bg-panel pad-xs",
      },
    },
    defaults: { variant: "underline" },
  })

  let {
    variant = "underline",
    class: className,
    ...rest
  }: PartProps<"div", TabsListState> & {
    /** Visual style of the tab list and its tabs. */
    variant?: "underline" | "pills"
  } = $props()
</script>

<TabsListPrimitive data-variant={variant} class={cn(styles({ variant }), className)} {...rest} />