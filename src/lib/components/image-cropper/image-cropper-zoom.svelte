<script lang="ts">
  import {
    ImageCropperZoom as ImageCropperZoomPrimitive,
    type ImageCropperState,
  } from "@ui-sdk/svelte/image-cropper"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"input", ImageCropperState, "value"> = $props()
</script>

<ImageCropperZoomPrimitive
  class={cn(
    "min0 grow pointer",
    className,
  )}
  {...rest}
/>