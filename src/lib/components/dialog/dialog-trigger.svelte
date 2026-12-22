<script lang="ts">
  import {
    DialogTrigger as DialogTriggerPrimitive,
    type DialogTriggerProps,
    type DialogTriggerState,
  } from "@ui-sdk/svelte/dialog"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"button", DialogTriggerState> & DialogTriggerProps = $props()
</script>

<DialogTriggerPrimitive
  class={cn(
    "themed inline-flex h-lg ycenter xcenter gap-sm radius-md px-bs text-md weight-500 hover-bg-theme",
    className,
  )}
  {...rest}
/>