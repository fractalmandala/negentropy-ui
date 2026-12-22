<script lang="ts">
  import { TabsIndicator as TabsIndicatorPrimitive, type TabsIndicatorState } from "@ui-sdk/svelte/tabs"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"span", TabsIndicatorState> = $props()
</script>

<TabsIndicatorPrimitive
  class={cn("themed absolute radius-full", className)}
  {...rest}
/>