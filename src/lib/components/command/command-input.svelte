<script lang="ts">
  import { CommandInput as CommandInputPrimitive, type CommandInputState } from "@ui-sdk/svelte/command"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"input", CommandInputState> = $props()
</script>

<CommandInputPrimitive
  class={cn(
    "h-xl wfull min0 shrink-0 bb px-md text-md text-primary",
    className,
  )}
  {...rest}
/>