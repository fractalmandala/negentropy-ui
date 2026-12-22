<script lang="ts">
  import {
    InputGroup as InputGroupPrimitive,
    type InputGroupOptions,
    type InputGroupState,
  } from "@ui-sdk/svelte/input"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", InputGroupState> & InputGroupOptions = $props()
</script>

<InputGroupPrimitive
  class={cn(
    "row wfull ycenter gap-sm radius-md border bg-surface px-md text-muted field-ring",
    className,
  )}
  {...rest}
/>