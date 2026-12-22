<script lang="ts">
  import {
    ImageCropperFlip as ImageCropperFlipPrimitive,
    type ImageCropperFlipProps,
    type ImageCropperState,
  } from "@ui-sdk/svelte/image-cropper"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"button", ImageCropperState, "type" | "onclick"> & ImageCropperFlipProps = $props()
</script>

<ImageCropperFlipPrimitive
  class={cn(
    "inline-flex h-lg shrink-0 ycenter xcenter gap-sm radius-md border border-strong px-bs text-md weight-500 nowrap text-primary",
    "hover-bg-panel",
    "icon",
    className,
  )}
  {...rest}
/>