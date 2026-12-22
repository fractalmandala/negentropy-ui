<script lang="ts">
  import { CommandItemText as CommandItemTextPrimitive, type CommandItemTextState } from "@ui-sdk/svelte/command"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"span", CommandItemTextState> = $props()
</script>

<CommandItemTextPrimitive
  class={cn(
    "min0 grow truncate",
    className,
  )}
  {...rest}
/>