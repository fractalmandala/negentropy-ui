<script lang="ts">
  import { PaginationEllipsis as PaginationEllipsisPrimitive } from "@ui-sdk/svelte/pagination"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"span"> = $props()
</script>

<PaginationEllipsisPrimitive
  class={cn("inline-flex h-lg ycenter xcenter text-muted icon", className)}
  {...rest}
/>