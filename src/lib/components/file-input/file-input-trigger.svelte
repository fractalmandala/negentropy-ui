<script lang="ts">
  import {
    FileInputTrigger as FileInputTriggerPrimitive,
    type FileInputState,
    type FileInputTriggerProps,
  } from "@ui-sdk/svelte/file-input"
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
  }: PartProps<"button", FileInputState, "type"> &
    FileInputTriggerProps & {
      tone?: "solid" | "outline" | "ghost"
      size?: "sm" | "md" | "lg" | "icon"
    } = $props()
</script>

<FileInputTriggerPrimitive class={cn(styles({ tone, size }), className)} {...rest} />