<script lang="ts">
  import {
    Field,
    FieldLabel,
    FieldDescription,
    FieldError,
    FieldControl,
  } from "#lib/components/field"
</script>

<Field name="username">
  <FieldLabel>Username</FieldLabel>
  <FieldControl autocomplete="username" required />
  <FieldDescription>This is your public name.</FieldDescription>
  <FieldError />
</Field>
