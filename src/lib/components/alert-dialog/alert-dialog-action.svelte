<script lang="ts">
  import {
    AlertDialogClose as AlertDialogClosePrimitive,
    type AlertDialogCloseProps,
    type AlertDialogCloseState,
  } from "@ui-sdk/svelte/alert-dialog"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"
  import { defineVariants } from "#lib/utils/variants"

  const styles = defineVariants({
    base: "inline-flex h-lg ycenter xcenter gap-sm radius-md px-bs text-sm weight-500 icon",
    variants: {
      tone: {
        solid: "themed hover-bg-theme",
        danger: "danger hover-dim",
        outline: "border border-strong text-primary",
      },
    },
    defaults: { tone: "solid" },
  })

  let {
    tone = "solid",
    value = "confirm",
    class: className,
    ...rest
  }: PartProps<"button", AlertDialogCloseState> &
    AlertDialogCloseProps & {
      tone?: "solid" | "danger" | "outline"
    } = $props()
</script>

<AlertDialogClosePrimitive {value} class={cn(styles({ tone }), className)} {...rest} />