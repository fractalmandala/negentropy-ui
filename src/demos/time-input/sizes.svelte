<script lang="ts">
  import { TimeInput } from "#lib/components/time-input"
  import { Field, FieldLabel } from "#lib/components/field"
</script>

<div class="w-full max-w-xs">
  <div class="flex flex-col gap-4">
    <Field>
      <FieldLabel>Small</FieldLabel>
      <TimeInput size="sm" defaultValue="09:30" />
    </Field>
    <Field>
      <FieldLabel>Medium</FieldLabel>
      <TimeInput size="md" defaultValue="09:30" />
    </Field>
    <Field>
      <FieldLabel>Large</FieldLabel>
      <TimeInput size="lg" defaultValue="09:30" />
    </Field>
  </div>
</div>
