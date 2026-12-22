<script lang="ts">
  import {
    Textarea as TextareaPrimitive,
    type TextControlProps,
    type TextareaOptions,
    type TextareaState,
  } from "@ui-sdk/svelte/textarea"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"
  import { defineVariants } from "#lib/utils/variants"

  const styles = defineVariants({
    base: "wfull min0 radius-md border bg-surface text-primary placeholder-faint",
    variants: {
      size: {
        sm: "px-sm py-xs text-md",
        md: "px-md py-sm text-md",
        lg: "px-bs py-md text-bs",
      },
      resize: {
        vertical: "resize-y",
        none: "resize-none",
        both: "resize",
      },
    },
    defaults: { size: "md", resize: "vertical" },
  })

  let {
    value = $bindable(),
    size = "md",
    resize = "vertical",
    class: className,
    ...rest
  }: PartProps<"textarea", TextareaState, "value" | "defaultValue" | "defaultvalue"> &
    TextControlProps &
    TextareaOptions & {
      /** Text size and padding. */
      size?: "sm" | "md" | "lg"
      /** Which way the user can drag the corner. Use `none` with autoResize. */
      resize?: "vertical" | "none" | "both"
    } = $props()
</script>

<TextareaPrimitive
  bind:value={value}
  class={cn(styles({ size, resize }), className)}
  {...rest}
/>