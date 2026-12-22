<script lang="ts">
  import {
    ToastAction as ToastActionPrimitive,
    type ToastActionProps,
    type ToastButtonState,
  } from "@ui-sdk/svelte/toast"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"button", ToastButtonState> & ToastActionProps = $props()
</script>

<ToastActionPrimitive
  class={cn(
    "inline-flex h-lg shrink-0 ycenter xcenter radius-md border border-strong px-md text-sm weight-500 text-primary hover-bg-panel",
    className,
  )}
  {...rest}
/>