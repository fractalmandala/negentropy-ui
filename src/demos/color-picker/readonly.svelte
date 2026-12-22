<script lang="ts">
  import {
    ColorPicker,
    ColorPickerInput,
    ColorPickerSwatch,
  } from "#lib/components/color-picker"
</script>

<ColorPicker aria-label="Theme color" defaultValue="#0ea5e9" readOnly>
  <div class="flex items-center gap-2">
    <ColorPickerSwatch />
    <ColorPickerInput aria-label="Hex" />
  </div>
</ColorPicker>
