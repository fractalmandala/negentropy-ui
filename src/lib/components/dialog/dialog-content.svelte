<script lang="ts">
  import {
    DialogContent as DialogContentPrimitive,
    type DialogContentProps,
    type DialogContentState,
  } from "@ui-sdk/svelte/dialog"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", DialogContentState> & DialogContentProps = $props()
</script>

<DialogContentPrimitive
  class={cn(
    "box fixed cover z-modal gap-bs radius-lg border bg-surface pad-bs text-primary shad-2xl",
    className,
  )}
  {...rest}
/>