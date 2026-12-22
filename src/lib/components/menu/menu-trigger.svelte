<script lang="ts">
  import {
    MenuTrigger as MenuTriggerPrimitive,
    type MenuTriggerProps,
    type MenuTriggerState,
  } from "@ui-sdk/svelte/menu"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"
  import { defineVariants } from "#lib/utils/variants"

  const styles = defineVariants({
    base: "inline-flex shrink-0 ycenter xcenter gap-sm radius-md weight-500 nowrap icon",
    variants: {
      tone: {
        solid: "themed hover-bg-theme",
        outline:
          "border border-strong bg-surface text-primary shad-sm hover-bg-panel",
        ghost: "text-primary hover-bg-panel",
      },
      size: {
        sm: "h-lg px-sm text-md",
        md: "h-lg px-bs text-md",
      },
    },
    defaults: { tone: "outline", size: "md" },
  })

  let {
    tone = "outline",
    size = "md",
    class: className,
    ...rest
  }: PartProps<"button", MenuTriggerState> &
    MenuTriggerProps & {
      tone?: "solid" | "outline" | "ghost"
      size?: "sm" | "md"
    } = $props()
</script>

<MenuTriggerPrimitive
  class={cn(
    styles({ tone, size }),
    className,
  )}
  {...rest}
/>