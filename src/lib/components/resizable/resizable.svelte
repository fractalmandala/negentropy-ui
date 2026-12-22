<script lang="ts">
  import {
    Resizable as ResizablePrimitive,
    type ResizableOptions,
    type ResizableState,
  } from "@ui-sdk/svelte/resizable"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    layout = $bindable(),
    class: className,
    ...rest
  }: PartProps<"div", ResizableState> & ResizableOptions = $props()
</script>

<ResizablePrimitive
  bind:layout={layout}
  class={cn(
    "wfull measure-md overflow-hidden radius-bs border bg-surface",
    className,
  )}
  {...rest}
/>