<script lang="ts">
  import {
    SelectClear as SelectClearPrimitive,
    type SelectClearProps,
    type SelectClearState,
  } from "@ui-sdk/svelte/select"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"button", SelectClearState> & SelectClearProps = $props()
</script>

<SelectClearPrimitive
  class={cn(
    "inline-flex h-md square shrink-0 ycenter xcenter radius-sm text-muted hover-bg-panel hover-text-primary icon-sm",
    className,
  )}
  {...rest}
/>