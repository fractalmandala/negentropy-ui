<script lang="ts">
  import {
    ResizableHandle as ResizableHandlePrimitive,
    type ResizableHandleProps,
    type ResizableHandleState,
  } from "@ui-sdk/svelte/resizable"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", ResizableHandleState> & ResizableHandleProps = $props()
</script>

<ResizableHandlePrimitive
  class={cn(
    "relative z-raised row shrink-0 ycenter xcenter",
    className,
  )}
  {...rest}
/>