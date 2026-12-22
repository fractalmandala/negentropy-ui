<script lang="ts">
  import { ProgressIndicator as ProgressIndicatorPrimitive, type ProgressState } from "@ui-sdk/svelte/progress"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", ProgressState> = $props()
</script>

<ProgressIndicatorPrimitive
  class={cn(
    "themed hfull radius-full",
    className,
  )}
  {...rest}
/>