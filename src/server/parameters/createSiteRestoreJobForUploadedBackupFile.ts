import { z } from 'zod';
import type { AttachmentInput } from '#/core';

export const CreateSiteRestoreJobForUploadedBackupFileSchema = z.object({
  file: z.custom<AttachmentInput | AttachmentInput[]>(),
});

export type CreateSiteRestoreJobForUploadedBackupFile = z.input<typeof CreateSiteRestoreJobForUploadedBackupFileSchema>;
