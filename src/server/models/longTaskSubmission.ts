import { z } from 'zod';
import { apiObject } from '#/core';

export const LongTaskSubmissionSchema = apiObject({
  id: z.string().optional(),
  links: z.record(z.string(), z.any()).nullish(),
  resultPath: z.string().optional(),
  statusPath: z.string().optional(),
});

export type LongTaskSubmission = z.infer<typeof LongTaskSubmissionSchema>;
