<script lang="ts">
  import { RatingItem as RatingItemPrimitive, type RatingItemState } from "@ui-sdk/svelte/rating"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"


  let { size = "md", class: className, ...rest }:
    PartProps<"span", RatingItemState> & { size?: "sm" | "md" | "lg" } = $props()
</script>

<RatingItemPrimitive
  data-size={size}
  class={cn("relative inline-flex", className)}
  {...rest}
/>