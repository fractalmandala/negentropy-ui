<script lang="ts">
  import { Toast as ToastPrimitive, type ToastState } from "@ui-sdk/svelte/toast"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"li", ToastState> = $props()
</script>

<ToastPrimitive
  class={cn(
    "absolute row ycenter gap-md overflow-hidden radius-bs border bg-surface pad-bs text-sm text-primary shad-lg select-none",
    className,
  )}
  {...rest}
/>