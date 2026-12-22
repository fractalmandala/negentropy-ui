<script lang="ts">
  import {
    PasswordInputControl as PasswordInputControlPrimitive,
    type PasswordInputState,
  } from "@ui-sdk/svelte/password-input"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"input", PasswordInputState, "value" | "defaultValue" | "defaultvalue"> = $props()
</script>

<PasswordInputControlPrimitive
  class={cn(
    "hfull min0 grow text-md text-primary",
    className,
  )}
  {...rest}
/>