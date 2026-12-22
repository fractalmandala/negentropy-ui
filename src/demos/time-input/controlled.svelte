<script lang="ts">
  import { TimeInput } from "#lib/components/time-input"
  import { Field, FieldLabel } from "#lib/components/field"
  import { Button } from "#lib/components/button"

  let value = $state<string | null>("09:30")
</script>

<div class="flex w-full max-w-xs flex-col gap-3">
  <Button size="sm" tone="outline" onclick={() => (value = null)}>Clear</Button>
  <Field>
    <FieldLabel>Standup</FieldLabel>
    <TimeInput bind:value={value} />
  </Field>
  <p class="text-sm text-muted">value: {value ?? "null"}</p>
</div>
