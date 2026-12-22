<script lang="ts">
  import {
    CarouselViewport as CarouselViewportPrimitive,
    type CarouselViewportState,
  } from "@ui-sdk/svelte/carousel"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"div", CarouselViewportState> = $props()
</script>

<CarouselViewportPrimitive
  class={cn(
    "min0 radius-bs",
    className,
  )}
  {...rest}
/>