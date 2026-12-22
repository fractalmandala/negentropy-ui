<script lang="ts">
  import {
    FileInputItem as FileInputItemPrimitive,
    type FileInputItemState,
  } from "@ui-sdk/svelte/file-input"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", FileInputItemState> & {
    file?: File
  } = $props()
</script>

<FileInputItemPrimitive
  class={cn(
    "row min0 ycenter gap-sm radius-md pl-sm pr-xs",
    className,
  )}
  {...rest}
/>