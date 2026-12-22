<script lang="ts">
  import { MeterTrack as MeterTrackPrimitive, type MeterState } from "@ui-sdk/svelte/meter"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }: PartProps<"div", MeterState> = $props()
</script>

<MeterTrackPrimitive
  class={cn("row h-xs wfull overflow-hidden radius-full bg-panel pad-xs", className)}
  {...rest}
/>