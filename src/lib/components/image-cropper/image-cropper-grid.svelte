<script lang="ts">
  import {
    ImageCropperGrid as ImageCropperGridPrimitive,
    type ImageCropperState,
  } from "@ui-sdk/svelte/image-cropper"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", ImageCropperState> = $props()
</script>

<ImageCropperGridPrimitive
  class={cn(
    "radius-inherit opacity-0",
    className,
  )}
  {...rest}
/>