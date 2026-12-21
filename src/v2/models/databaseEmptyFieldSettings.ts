import type { z } from 'zod';
import { apiObject } from '#/core';

/**
 * Field types with no type-specific settings.
 *
 * @experimental
 */
export const DatabaseEmptyFieldSettingsSchema = apiObject({});

/** @experimental */
export type DatabaseEmptyFieldSettings = z.infer<typeof DatabaseEmptyFieldSettingsSchema>;
