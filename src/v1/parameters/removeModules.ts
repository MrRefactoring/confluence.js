import { z } from 'zod';

/** @experimental */
export const RemoveModulesSchema = z.object({
  /**
   * The key of the module to remove. To include multiple module keys, provide multiple copies of this parameter. For
   * example, `moduleKey=dynamic-attachment-entity-property&moduleKey=dynamic-select-field`. Nonexistent keys are
   * ignored.
   */
  moduleKey: z.union([z.array(z.string()), z.string()]),
});

/** @experimental */
export type RemoveModules = z.input<typeof RemoveModulesSchema>;
