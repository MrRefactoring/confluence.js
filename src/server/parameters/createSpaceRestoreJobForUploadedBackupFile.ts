import { z } from 'zod';
import type { AttachmentInput } from '#/core';

export const CreateSpaceRestoreJobForUploadedBackupFileSchema = z.object({
  file: z.custom<AttachmentInput | AttachmentInput[]>(),
});

export type CreateSpaceRestoreJobForUploadedBackupFile = z.input<
  typeof CreateSpaceRestoreJobForUploadedBackupFileSchema
>;
