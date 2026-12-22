<script lang="ts">
  import {
    FileInputItemRemove as FileInputItemRemovePrimitive,
    type FileInputItemRemoveState,
  } from "@ui-sdk/svelte/file-input"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"button", FileInputItemRemoveState, "type"> & {
    file?: File
  } = $props()
</script>

<FileInputItemRemovePrimitive
  class={cn(
    "inline-grid h-md square shrink-0 center radius-sm border-none pad-none text-muted",
    className,
  )}
  {...rest}
/>