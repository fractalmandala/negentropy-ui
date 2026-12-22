<script lang="ts">
  import { Checkbox, CheckboxIndicator } from "#lib/components/checkbox"
  import { Check } from "@lucide/svelte"
</script>

<label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
  <Checkbox>
    <CheckboxIndicator>
      <Check aria-hidden="true" />
    </CheckboxIndicator>
  </Checkbox>
  Accept terms and conditions
</label>
