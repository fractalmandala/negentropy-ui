<script lang="ts">
  import {
    Switch as SwitchPrimitive,
    type SwitchOptions,
    type SwitchState,
  } from "@ui-sdk/svelte/switch"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"
  import { defineVariants } from "#lib/utils/variants"

  const styles = defineVariants({
    base: "relative inline-flex shrink-0 ycenter radius-full bg-line-strong",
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
    checked = $bindable(),
    size = "md",
    class: className,
    ...rest
  }: PartProps<"button", SwitchState> &
    SwitchOptions & {
      size?: "sm" | "md" | "lg"
    } = $props()
</script>

<SwitchPrimitive
  bind:checked={checked}
  data-size={size}
  class={cn(styles({ size }), className)}
  {...rest}
/>