<script lang="ts">
  import {
    ImageCropperHandle as ImageCropperHandlePrimitive,
    type ImageCropperHandleProps,
    type ImageCropperHandleState,
  } from "@ui-sdk/svelte/image-cropper"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", ImageCropperHandleState> & ImageCropperHandleProps = $props()
</script>

<ImageCropperHandlePrimitive
  class={cn(
    "absolute size-2 radius-xs bg-white",
    className,
  )}
  {...rest}
/>