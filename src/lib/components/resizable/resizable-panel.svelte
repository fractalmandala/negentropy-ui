<script lang="ts">
  import {
    ResizablePanel as ResizablePanelPrimitive,
    type ResizablePanelProps,
    type ResizablePanelState,
  } from "@ui-sdk/svelte/resizable"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", ResizablePanelState> & ResizablePanelProps = $props()
</script>

<ResizablePanelPrimitive
  class={cn(
    "box hmin0 min0 gap-xs overflow-hidden pad-bs",
    className,
  )}
  {...rest}
/>