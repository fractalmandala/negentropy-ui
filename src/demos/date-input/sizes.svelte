<script lang="ts">
  import { DateInput } from "#lib/components/date-input"
  import { Field, FieldLabel } from "#lib/components/field"
</script>

<div class="w-full max-w-xs">
  <div class="flex flex-col gap-4">
    <Field>
      <FieldLabel>Small</FieldLabel>
      <DateInput size="sm" defaultValue="2026-11-02" />
    </Field>
    <Field>
      <FieldLabel>Medium</FieldLabel>
      <DateInput size="md" defaultValue="2026-11-02" />
    </Field>
    <Field>
      <FieldLabel>Large</FieldLabel>
      <DateInput size="lg" defaultValue="2026-11-02" />
    </Field>
  </div>
</div>
