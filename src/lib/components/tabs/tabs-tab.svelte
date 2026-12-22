<script lang="ts">
  import {
    TabsTab as TabsTabPrimitive,
    type TabsTabProps,
    type TabsTabState,
  } from "@ui-sdk/svelte/tabs"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"button", TabsTabState> & TabsTabProps = $props()
</script>

<TabsTabPrimitive
  class={cn(
    "inline-flex ycenter xcenter gap-sm nowrap px-md py-xs text-md weight-500 text-muted hover-text-primary",
    className,
  )}
  {...rest}
/>