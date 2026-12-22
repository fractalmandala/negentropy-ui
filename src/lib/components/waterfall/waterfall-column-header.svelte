<script lang="ts">
  import { WaterfallColumnHeader as WaterfallColumnHeaderPrimitive } from "@ui-sdk/svelte/waterfall"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"div"> = $props()
</script>

<WaterfallColumnHeaderPrimitive
  class={cn(
    "shrink-0",
    className,
  )}
  {...rest}
/>