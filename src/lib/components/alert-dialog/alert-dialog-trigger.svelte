<script lang="ts">
  import {
    AlertDialogTrigger as AlertDialogTriggerPrimitive,
    type AlertDialogTriggerProps,
    type AlertDialogTriggerState,
  } from "@ui-sdk/svelte/alert-dialog"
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
        danger: "danger hover-dim",
      },
    },
    defaults: { tone: "solid" },
  })

  let {
    tone = "solid",
    class: className,
    ...rest
  }: PartProps<"button", AlertDialogTriggerState> &
    AlertDialogTriggerProps & {
      tone?: "solid" | "outline" | "ghost" | "danger"
    } = $props()
</script>

<AlertDialogTriggerPrimitive class={cn(styles({ tone }), className)} {...rest} />