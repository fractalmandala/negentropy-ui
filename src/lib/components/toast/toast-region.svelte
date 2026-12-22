<script lang="ts">
  import { ToastRegion as ToastRegionPrimitive, type ToastRegionProps } from "@ui-sdk/svelte/toast"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: ToastRegionProps = $props()
</script>

<ToastRegionPrimitive
  class={cn(
    "mar-bs pad-none",
    className,
  )}
  {...rest}
/>