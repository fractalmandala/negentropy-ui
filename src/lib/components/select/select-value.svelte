<script lang="ts">
  import {
    SelectValue as SelectValuePrimitive,
    type SelectValueProps,
    type SelectValueState,
  } from "@ui-sdk/svelte/select"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"span", SelectValueState> & SelectValueProps = $props()
</script>

<SelectValuePrimitive
  class={cn(
    "row min0 grow ycenter gap-sm overflow-hidden nowrap",
    className,
  )}
  {...rest}
/>