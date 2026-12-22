<script lang="ts">
  import { WaterfallHeaderRow as WaterfallHeaderRowPrimitive } from "@ui-sdk/svelte/waterfall"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"div"> = $props()
</script>

<WaterfallHeaderRowPrimitive
  class={cn("row h-lg ycenter gap-sm radius-md px-sm text-md text-muted", className)}
  {...rest}
/>