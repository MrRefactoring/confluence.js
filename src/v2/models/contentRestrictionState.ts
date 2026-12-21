import type { z } from 'zod';
import { openEnum } from '#/core';

/**
 * The direct restriction state of a content item. Inherited restrictions are not represented by this REST enum.
 *
 * - `OPEN` – No direct restrictions. Effective access may still be restricted by a parent.
 * - `EDIT_RESTRICTED` – Direct viewing is open but editing is restricted to explicitly granted users/groups.
 * - `VIEW_RESTRICTED` – Direct viewing and editing are restricted to explicitly granted users/groups.
 */
export const ContentRestrictionStateSchema = openEnum(['OPEN', 'EDIT_RESTRICTED', 'VIEW_RESTRICTED']);

export type ContentRestrictionState = z.infer<typeof ContentRestrictionStateSchema>;
