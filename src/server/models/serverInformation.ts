import { z } from 'zod';
import { apiObject } from '#/core';

export const ServerInformationSchema = apiObject({
  baseUrl: z.string().optional(),
  version: z.string().optional(),
  buildNumber: z.number().optional(),
  marketplaceBuildNumber: z.number().optional(),
  buildDate: z.string().optional(),
});

export type ServerInformation = z.infer<typeof ServerInformationSchema>;
