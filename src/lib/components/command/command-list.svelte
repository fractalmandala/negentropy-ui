<script lang="ts">
  import { CommandList as CommandListPrimitive, type CommandListState } from "@ui-sdk/svelte/command"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", CommandListState> = $props()
</script>

<CommandListPrimitive
  class={cn(
    "relative max-h-72 hmin0 grow scroll-y overscroll-contain pad-xs",
    className,
  )}
  {...rest}
/>