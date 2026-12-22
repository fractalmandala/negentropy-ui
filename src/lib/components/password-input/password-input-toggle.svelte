<script lang="ts">
  import {
    PasswordInputToggle as PasswordInputTogglePrimitive,
    type PasswordInputState,
  } from "@ui-sdk/svelte/password-input"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"button", PasswordInputState> = $props()
</script>

<PasswordInputTogglePrimitive
  class={cn(
    "inline-flex h-md square shrink-0 ycenter xcenter radius-sm text-muted hover-bg-panel hover-text-primary icon",
    className,
  )}
  {...rest}
/>