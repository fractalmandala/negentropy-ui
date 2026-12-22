<script lang="ts">
  import {
    Input as InputPrimitive,
    type InputState,
    type TextControlProps,
  } from "@ui-sdk/svelte/input"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"
  import { defineVariants } from "#lib/utils/variants"

  const styles = defineVariants({
    base: "wfull min0 radius-md border bg-surface text-primary placeholder-faint",
    variants: {
      size: {
        sm: "h-lg px-sm text-md",
        md: "h-lg px-md text-md",
        lg: "h-xl px-bs text-bs",
      },
    },
    defaults: { size: "md" },
  })

  let {
    value = $bindable(),
    size = "md",
    class: className,
    ...rest
  }: PartProps<"input", InputState, "value" | "defaultValue" | "defaultvalue" | "size"> &
    TextControlProps & {
      /** Height and padding. Replaces the native size attribute, which counts characters. */
      size?: "sm" | "md" | "lg"
    } = $props()
</script>

<InputPrimitive bind:value={value} class={cn(styles({ size }), className)} {...rest} />