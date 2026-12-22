<script lang="ts">
  import { ToastTitle as ToastTitlePrimitive } from "@ui-sdk/svelte/toast"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div"> = $props()
</script>

<ToastTitlePrimitive
  class={cn("min0 grow text-md lh13 weight-600 text-primary", className)}
  {...rest}
/>