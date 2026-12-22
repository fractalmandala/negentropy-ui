<script lang="ts">
  import { TokenInputTokenRemove as TokenInputTokenRemovePrimitive } from "@ui-sdk/svelte/token-input"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"span"> = $props()
</script>

<TokenInputTokenRemovePrimitive
  class={cn(
    "inline-grid h-xs square shrink-0 cursor-default center radius-xs text-muted hover-text-primary icon-sm",
    className,
  )}
  {...rest}
/>