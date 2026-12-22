<script lang="ts">
  import {
    Toggle as TogglePrimitive,
    type ToggleOptions,
    type ToggleState,
  } from "@ui-sdk/svelte/toggle"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"
  import { defineVariants } from "#lib/utils/variants"

  const styles = defineVariants({
    base: "inline-flex shrink-0 ycenter xcenter gap-sm radius-md weight-500 nowrap icon",
    variants: {
      tone: {
        solid:
          "bg-panel text-primary hover-bg-line",
        outline:
          "border border-strong text-primary",
        ghost:
          "text-muted hover-bg-panel hover-text-primary",
      },
      size: {
        sm: "h-lg px-md text-md icon-sm",
        md: "h-lg px-bs text-sm icon",
        lg: "h-xl px-lg text-bs icon",
        icon: "h-lg w-9 icon",
      },
    },
    defaults: { tone: "outline", size: "md" },
  })

  let {
    pressed = $bindable(),
    tone = "outline",
    size = "md",
    class: className,
    ...rest
  }: PartProps<"button", ToggleState> &
    ToggleOptions & {
      tone?: "solid" | "outline" | "ghost"
      size?: "sm" | "md" | "lg" | "icon"
    } = $props()
</script>

<TogglePrimitive
  bind:pressed={pressed}
  data-tone={tone}
  class={cn(styles({ tone, size }), className)}
  {...rest}
/>