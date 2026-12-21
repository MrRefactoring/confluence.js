import { z } from 'zod';
import { apiObject } from '#/core';

/** @experimental */
export const AccessByEmailSchema = apiObject({
  /** List of emails that do not have access to site. */
  emailsWithoutAccess: z.array(z.string()).optional(),
  /** List of invalid emails provided in the request. */
  invalidEmails: z.array(z.string()).optional(),
  /** Emails from the request that have no access to the site. */
  noAccessEmails: z.array(z.unknown()).optional(),
});

/** @experimental */
export type AccessByEmail = z.infer<typeof AccessByEmailSchema>;
