<script lang="ts">
  import {
    CommandItem as CommandItemPrimitive,
    type CommandItemProps,
    type CommandItemState,
  } from "@ui-sdk/svelte/command"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", CommandItemState> & CommandItemProps = $props()
</script>

<CommandItemPrimitive
  class={cn(
    "row cursor-default ycenter gap-sm radius-md px-sm py-sm text-md text-primary select-none",
    className,
  )}
  {...rest}
/>