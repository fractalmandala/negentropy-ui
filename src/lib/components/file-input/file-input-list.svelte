<script lang="ts">
  import {
    FileInputList as FileInputListPrimitive,
    type FileInputState,
  } from "@ui-sdk/svelte/file-input"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", FileInputState> = $props()
</script>

<FileInputListPrimitive
  class={cn(
    "box self-stretch radius-bs border bg-surface text-sm",
    className,
  )}
  {...rest}
/>