<script lang="ts">
  import {
    ImageCropperSelection as ImageCropperSelectionPrimitive,
    type ImageCropperState,
  } from "@ui-sdk/svelte/image-cropper"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"

  let {
    class: className,
    ...rest
  }: PartProps<"div", ImageCropperState> = $props()
</script>

<ImageCropperSelectionPrimitive
  class={cn(
    "outline",
    className,
  )}
  {...rest}
/>