<script lang="ts">
  import {
    TokenInputEditor as TokenInputEditorPrimitive,
    type TokenInputEditorProps,
    type TokenInputEditorState,
  } from "@ui-sdk/svelte/token-input"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", TokenInputEditorState> & TokenInputEditorProps = $props()
</script>

<TokenInputEditorPrimitive
  class={cn(
    "relative min-h-20 wfull radius-md border bg-surface px-md py-sm text-md text-primary",
    className,
  )}
  {...rest}
/>