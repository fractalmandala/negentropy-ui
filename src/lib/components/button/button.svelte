<script lang="ts">
  import {
    Button as ButtonPrimitive,
    type ButtonOptions,
    type ButtonState,
  } from "@ui-sdk/svelte/button"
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
        soft: "secondary hover-bg-panel",
        danger: "danger hover-dim",
      },
      size: {
        sm: "h-lg px-md text-md icon-sm",
        md: "h-lg px-bs text-sm icon",
        lg: "h-xl px-lg text-bs icon",
        icon: "h-lg w-9 icon",
      },
    },
    defaults: { tone: "solid", size: "md" },
  })

  let {
    tone = "solid",
    size = "md",
    class: className,
    ...rest
  }: PartProps<"button", ButtonState, "type" | "onclick"> &
    ButtonOptions & {
      /** Visual style. */
      tone?: "solid" | "outline" | "ghost" | "soft" | "danger"
      /** Height and padding. `icon` is a square for a single icon. */
      size?: "sm" | "md" | "lg" | "icon"
    } = $props()
</script>

<ButtonPrimitive data-tone={tone} class={cn(styles({ tone, size }), className)} {...rest} />