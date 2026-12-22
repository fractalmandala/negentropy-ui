<script lang="ts">
  import {
    CarouselIndicator as CarouselIndicatorPrimitive,
    type CarouselIndicatorProps,
    type CarouselIndicatorState,
  } from "@ui-sdk/svelte/carousel"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"button", CarouselIndicatorState> & CarouselIndicatorProps = $props()
</script>

<CarouselIndicatorPrimitive
  class={cn(
    "shrink-0 radius-full bg-line-strong hover-bg-muted",
    className,
  )}
  {...rest}
/>