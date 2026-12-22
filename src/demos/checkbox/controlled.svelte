<script lang="ts">
  import {
    Checkbox,
    CheckboxIndicator,
    type CheckedState,
  } from "#lib/components/checkbox"
  import { Button } from "#lib/components/button"
  import { Check } from "@lucide/svelte"

  let checked = $state<CheckedState>(false)
</script>

<div class="flex w-full max-w-sm flex-col gap-3">
  <Button size="sm" tone="outline" onclick={() => (checked = !checked)}>Toggle from outside</Button>
  <label class="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
    <Checkbox bind:checked>
      <CheckboxIndicator>
        <Check aria-hidden="true" />
      </CheckboxIndicator>
    </Checkbox>
    Email me about product updates
  </label>
  <p class="text-sm text-muted">State: {String(checked)}</p>
</div>
