<script lang="ts">
  import {
    CarouselPlayToggle as CarouselPlayTogglePrimitive,
    type CarouselControlProps,
    type CarouselPlayToggleState,
  } from "@ui-sdk/svelte/carousel"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"button", CarouselPlayToggleState> & CarouselControlProps = $props()
</script>

<CarouselPlayTogglePrimitive
  class={cn(
    "inline-flex h-lg shrink-0 ycenter xcenter gap-sm radius-md border bg-surface px-md text-sm weight-500 text-primary hover-bg-panel icon",
    className,
  )}
  {...rest}
/>