<script lang="ts">
  import {
    TokenInputToken as TokenInputTokenPrimitive,
    type TokenInputTokenState,
  } from "@ui-sdk/svelte/token-input"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"span", TokenInputTokenState> = $props()
</script>

<TokenInputTokenPrimitive
  class={cn(
    "inline-flex ycenter gap-xs radius-sm border bg-panel px-sm text-xs lh13 nowrap text-primary icon-sm icon",
    className,
  )}
  {...rest}
/>