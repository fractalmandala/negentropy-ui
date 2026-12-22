<script lang="ts">
  import {
    PasswordInput as PasswordInputPrimitive,
    type PasswordInputOptions,
    type PasswordInputState,
  } from "@ui-sdk/svelte/password-input"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"
  import { defineVariants } from "#lib/utils/variants"

  const styles = defineVariants({
    base: "row wfull ycenter gap-xs radius-md border bg-surface px-md field-ring",
    variants: {
      size: { sm: "h-lg", md: "h-lg", lg: "h-xl" },
    },
    defaults: { size: "md" },
  })

  let {
    value = $bindable(),
    visible = $bindable(),
    size = "md",
    class: className,
    ...rest
  }: PartProps<"div", PasswordInputState> &
    Omit<PasswordInputOptions, "value" | "visible"> & {
      /** The password. */
      value?: string
      /** Whether the password is shown. */
      visible?: boolean
      /** Height of the field box. */
      size?: "sm" | "md" | "lg"
    } = $props()
</script>

<PasswordInputPrimitive
  bind:value={value}
  bind:visible={visible}
  data-size={size}
  class={cn(styles({ size }), className)}
  {...rest}
/>