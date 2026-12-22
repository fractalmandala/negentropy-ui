<script lang="ts">
  import { SelectStatus as SelectStatusPrimitive, type SelectStatusState } from "@ui-sdk/svelte/select"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"div", SelectStatusState> = $props()
</script>

<SelectStatusPrimitive
  class={cn("shrink-0 bt px-sm pt-xs pb-xs text-sm text-muted", className)}
  {...rest}
/>