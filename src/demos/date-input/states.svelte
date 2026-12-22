<script lang="ts">
  import { DateInput } from "#lib/components/date-input"
  import { Field, FieldLabel } from "#lib/components/field"
</script>

<div class="w-full max-w-xs">
  <div class="flex flex-col gap-4">
    <Field>
      <FieldLabel>Disabled</FieldLabel>
      <DateInput defaultValue="2026-11-02" disabled />
    </Field>
    <Field>
      <FieldLabel>Read-only</FieldLabel>
      <DateInput defaultValue="2026-11-02" readOnly />
    </Field>
    <Field>
      <FieldLabel>Required</FieldLabel>
      <DateInput name="signed" required />
    </Field>
  </div>
</div>
