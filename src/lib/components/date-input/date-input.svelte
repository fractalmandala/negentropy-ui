<script lang="ts">
  import {
    DateInput as DateInputPrimitive,
    type DateInputOptions,
    type DateInputState,
  } from "@ui-sdk/svelte/date-input"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"
  import { defineVariants } from "#lib/utils/variants"

  const styles = defineVariants({
    base: "inline-flex w-auto ycenter radius-md border bg-surface tabular-nums text-primary shad-sm",
    variants: {
      size: {
        sm: "h-lg px-sm text-sm",
        md: "h-lg px-sm text-md",
        lg: "h-xl px-md text-bs",
      },
    },
    defaults: { size: "md" },
  })

  let {
    value = $bindable(),
    size = "md",
    class: className,
    ...rest
  }: PartProps<"div", DateInputState> &
    Omit<DateInputOptions, "value"> & {
      value?: string | null
      size?: "sm" | "md" | "lg"
    } = $props()
</script>

<DateInputPrimitive bind:value={value} class={cn(styles({ size }), className)} {...rest} />