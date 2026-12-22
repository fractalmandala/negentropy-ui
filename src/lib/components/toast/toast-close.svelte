<script lang="ts">
  import {
    ToastClose as ToastClosePrimitive,
    type ToastButtonState,
    type ToastCloseProps,
  } from "@ui-sdk/svelte/toast"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"button", ToastButtonState> & ToastCloseProps = $props()
</script>

<ToastClosePrimitive
  class={cn(
    "inline-flex h-lg square shrink-0 ycenter xcenter radius-md text-muted hover-bg-panel hover-text-primary icon",
    className,
  )}
  {...rest}
/>