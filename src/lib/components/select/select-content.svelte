<script lang="ts">
  import {
    SelectContent as SelectContentPrimitive,
    type SelectContentProps,
    type SelectContentState,
  } from "@ui-sdk/svelte/select"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", SelectContentState> & SelectContentProps = $props()
</script>

<SelectContentPrimitive
  class={cn(
    "z-modal scroll-pad-sm scroll-y overscroll-contain radius-bs border bg-surface pad-xs text-primary shad-lg",
    className,
  )}
  {...rest}
/>