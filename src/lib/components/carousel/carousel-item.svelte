<script lang="ts">
  import { CarouselItem as CarouselItemPrimitive, type CarouselItemState } from "@ui-sdk/svelte/carousel"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"div", CarouselItemState> = $props()
</script>

<CarouselItemPrimitive
  class={cn(
    "min0 shrink-0",
    className,
  )}
  {...rest}
/>