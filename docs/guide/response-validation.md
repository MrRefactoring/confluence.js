# Response validation

The default `onSchemaMismatch: 'throw'` raises `SchemaMismatchError` for a mismatch. Additional fields pass through. Use `'warn'` to log a warning, `'silent'` to suppress the warning, or a callback to process a report. A response that fails validation can differ from its static type. Keep response bodies out of logs.
