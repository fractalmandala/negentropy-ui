<script lang="ts">
  import {
    FileInputDropzone as FileInputDropzonePrimitive,
    type FileInputDropzoneProps,
    type FileInputDropzoneState,
  } from "@ui-sdk/svelte/file-input"
  import type { PartProps } from "@ui-sdk/svelte"
  import { cn } from "#lib/utils/cn"
  import { defineVariants } from "#lib/utils/variants"

  const styles = defineVariants({
    base: "box min0 ycenter gap-xs self-stretch radius-bs border bg-surface px-lg py-xl ta-c",
    variants: {
      variant: {
        inline: "",
        overlay:
          "pointer-none fixed cover z-modal rect border-none pad-none pb-xl",
      },
    },
    defaults: { variant: "inline" },
  })

  let {
    variant = "inline",
    class: className,
    ...rest
  }: PartProps<"div", FileInputDropzoneState> &
    FileInputDropzoneProps & {
      variant?: "inline" | "overlay"
    } = $props()
</script>

<FileInputDropzonePrimitive class={cn(styles({ variant }), className)} {...rest} />