<script lang="ts">
  import {
    ImageCropperViewport as ImageCropperViewportPrimitive,
    type ImageCropperState,
  } from "@ui-sdk/svelte/image-cropper"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", ImageCropperState> = $props()
</script>

<ImageCropperViewportPrimitive
  class={cn(
    "relative overflow-hidden radius-bs bg-panel",
    className,
  )}
  {...rest}
/>