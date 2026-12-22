<script lang="ts">
  import { DrawerClose as DrawerClosePrimitive } from "@ui-sdk/svelte/drawer"
  import type { DialogCloseProps, DialogCloseState } from "@ui-sdk/svelte/dialog"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"
  import { defineVariants } from "#lib/utils/variants"

  const styles = defineVariants({
    base: "inline-flex h-lg ycenter xcenter gap-sm radius-md px-bs text-sm weight-500 icon",
    variants: {
      tone: {
        solid: "themed hover-bg-theme",
        outline: "border border-strong text-primary",
        ghost: "text-muted hover-bg-panel hover-text-primary",
      },
    },
    defaults: { tone: "solid" },
  })

  let {
    tone = "solid",
    class: className,
    ...rest
  }: PartProps<"button", DialogCloseState> &
    DialogCloseProps & {
      tone?: "solid" | "outline" | "ghost"
    } = $props()
</script>

<DrawerClosePrimitive class={cn(styles({ tone }), className)} {...rest} />