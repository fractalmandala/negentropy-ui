<script lang="ts">
  import { PaginationNext as PaginationNextPrimitive, type PaginationStepState } from "@ui-sdk/svelte/pagination"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"a", PaginationStepState> = $props()
</script>

<PaginationNextPrimitive
  class={cn("inline-flex h-lg ycenter xcenter gap-xs radius-md px-sm text-sm weight-500 text-muted hover-bg-panel hover-text-primary icon", className)}
  {...rest}
/>