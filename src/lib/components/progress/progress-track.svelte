<script lang="ts">
  import { ProgressTrack as ProgressTrackPrimitive, type ProgressState } from "@ui-sdk/svelte/progress"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"
  import { defineVariants } from "#lib/utils/variants"

  const styles = defineVariants({
    base: "relative row wfull overflow-hidden radius-full border bg-panel",
    variants: {
      size: {
        sm: "",
        md: "",
        lg: "",
      },
    },
    defaults: { size: "md" },
  })

  let {
    size = "md",
    tone = "accent",
    class: className,
    ...rest
  }: PartProps<"div", ProgressState> & {
    /** Height of the rail. */
    size?: "sm" | "md" | "lg"
    /** Colour of the fill. */
    tone?: "accent" | "success" | "warning" | "danger"
  } = $props()
</script>

<ProgressTrackPrimitive
  data-size={size}
  data-tone={tone}
  class={cn(styles({ size }), className)}
  {...rest}
/>