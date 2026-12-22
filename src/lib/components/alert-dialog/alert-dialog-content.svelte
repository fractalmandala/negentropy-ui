<script lang="ts">
  import { AlertDialogContent as AlertDialogContentPrimitive } from "@ui-sdk/svelte/alert-dialog"
  import { type DialogContentProps, type DialogContentState } from "@ui-sdk/svelte/dialog"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  // AlertDialogContent is the dialog content part, so it carries the dialog's
  // state (presentation may be "sheet"); the narrower alert state would not fit.
  let {
    class: className,
    ...rest
  }: PartProps<"div", DialogContentState> & DialogContentProps = $props()
</script>

<AlertDialogContentPrimitive
  class={cn(
    "box fixed cover z-modal gap-bs radius-lg border bg-surface pad-bs text-primary shad-2xl",
    className,
  )}
  {...rest}
/>