<script lang="ts">
  import { SliderThumb as SliderThumbPrimitive, type SliderThumbProps, type SliderThumbState } from "@ui-sdk/svelte/slider"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let { class: className, ...rest }:
    PartProps<"div", SliderThumbState> & SliderThumbProps = $props()
</script>

<SliderThumbPrimitive
  class={cn("h-xs square radius-full border-2 border-strong bg shad-sm hover-bg-panel field-ring", className)}
  {...rest}
/>