<script lang="ts">
  import { DateInput } from "#lib/components/date-input"
  import { Field, FieldLabel } from "#lib/components/field"
</script>

<div class="w-full max-w-xs">
  <Field>
    <FieldLabel>Start date</FieldLabel>
    <DateInput defaultValue="2026-11-02" />
  </Field>
</div>
