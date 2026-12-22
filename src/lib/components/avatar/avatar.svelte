<script lang="ts">
  import {
    Avatar as AvatarPrimitive,
    type AvatarOptions,
    type AvatarState,
  } from "@ui-sdk/svelte/avatar"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"
  import { defineVariants } from "#lib/utils/variants"

  const styles = defineVariants({
    base: "relative inline-grid shrink-0 center overflow-hidden radius-full bg-panel text-muted select-none",
    variants: {
      size: {
        sm: "h-lg square text-sm",
        md: "h-xl square text-md",
        lg: "h-2xl square text-bs",
        xl: "h-3xl square text-xl",
      },
    },
    defaults: { size: "md" },
  })

  let {
    size = "md",
    class: className,
    ...rest
  }: PartProps<"span", AvatarState> &
    AvatarOptions & {
      size?: "sm" | "md" | "lg" | "xl"
    } = $props()
</script>

<AvatarPrimitive class={cn(styles({ size }), className)} {...rest} />