<script lang="ts">
  import { Radio as RadioPrimitive, type RadioProps, type RadioState } from "@ui-sdk/svelte/radio"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"
  import { defineVariants } from "#lib/utils/variants"

  const styles = defineVariants({
    base: "inline-flex shrink-0 ycenter xcenter radius-full border border-strong bg-surface",
    variants: {
      size: {
        sm: "h-xs square",
        md: "h-sm square",
        lg: "h-md square",
      },
    },
    defaults: { size: "md" },
  })

  let {
    size = "md",
    class: className,
    ...rest
  }: PartProps<"button", RadioState> &
    RadioProps & {
      size?: "sm" | "md" | "lg"
    } = $props()
</script>

<RadioPrimitive
  data-size={size}
  class={cn(styles({ size }), className)}
  {...rest}
/>