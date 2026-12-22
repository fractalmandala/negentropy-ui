<script lang="ts">
  import {
    Checkbox as CheckboxPrimitive,
    type CheckboxOptions,
    type CheckboxState,
  } from "@ui-sdk/svelte/checkbox"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"
  import { defineVariants } from "#lib/utils/variants"

  const styles = defineVariants({
    base: "inline-flex shrink-0 ycenter xcenter radius-sm border border-strong bg-surface text-on-theme",
    variants: {
      size: {
        sm: "icon",
        md: "h-xs square icon-sm",
        lg: "h-md square icon-sm",
      },
    },
    defaults: { size: "md" },
  })

  let {
    checked = $bindable(),
    size = "md",
    class: className,
    ...rest
  }: PartProps<"button", CheckboxState> &
    CheckboxOptions & {
      size?: "sm" | "md" | "lg"
    } = $props()
</script>

<CheckboxPrimitive
  bind:checked={checked}
  class={cn(styles({ size }), className)}
  {...rest}
/>