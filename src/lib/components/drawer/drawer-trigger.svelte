<script lang="ts">
  import { DrawerTrigger as DrawerTriggerPrimitive, type DrawerTriggerProps } from "@ui-sdk/svelte/drawer"
  import type { DialogTriggerState } from "@ui-sdk/svelte/dialog"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"
  import { defineVariants } from "#lib/utils/variants"

  const styles = defineVariants({
    base: "inline-flex h-lg ycenter xcenter gap-sm radius-md px-bs text-sm weight-500 icon",
    variants: {
      tone: {
        solid: "themed hover-bg-theme",
        outline: "border border-strong text-primary",
        ghost: "text-primary hover-bg-panel",
      },
    },
    defaults: { tone: "solid" },
  })

  let {
    tone = "solid",
    class: className,
    ...rest
  }: PartProps<"button", DialogTriggerState> &
    DrawerTriggerProps & {
      tone?: "solid" | "outline" | "ghost"
    } = $props()
</script>

<DrawerTriggerPrimitive class={cn(styles({ tone }), className)} {...rest} />