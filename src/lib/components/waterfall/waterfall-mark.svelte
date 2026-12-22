<script lang="ts">
  import {
    WaterfallMark as WaterfallMarkPrimitive,
    type WaterfallTimeProps,
    type WaterfallTimeState,
  } from "@ui-sdk/svelte/waterfall"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"span", WaterfallTimeState> & WaterfallTimeProps = $props()
</script>

<WaterfallMarkPrimitive
  class={cn(
    "pointer-none absolute pl-xs text-sm nowrap text-danger",
    className,
  )}
  {...rest}
/>