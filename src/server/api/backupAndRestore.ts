import { JobDetailsSchema, type JobDetails } from '../models/jobDetails';
import { SiteBackupJobDetailsSchema, type SiteBackupJobDetails } from '../models/siteBackupJobDetails';
import { SiteRestoreJobDetailsSchema, type SiteRestoreJobDetails } from '../models/siteRestoreJobDetails';
import { SpaceBackupJobDetailsSchema, type SpaceBackupJobDetails } from '../models/spaceBackupJobDetails';
import { SpaceRestoreJobDetailsSchema, type SpaceRestoreJobDetails } from '../models/spaceRestoreJobDetails';
import { FileInfoSchema, type FileInfo } from '../models/fileInfo';
import type { CancelJob } from '../parameters/cancelJob';
import type { CreateSiteBackupJob } from '../parameters/createSiteBackupJob';
import type { CreateSiteRestoreJob } from '../parameters/createSiteRestoreJob';
import type { CreateSiteRestoreJobForUploadedBackupFile } from '../parameters/createSiteRestoreJobForUploadedBackupFile';
import type { CreateSpaceBackupJob } from '../parameters/createSpaceBackupJob';
import type { CreateSpaceRestoreJob } from '../parameters/createSpaceRestoreJob';
import type { CreateSpaceRestoreJobForUploadedBackupFile } from '../parameters/createSpaceRestoreJobForUploadedBackupFile';
import type { DownloadBackupFile } from '../parameters/downloadBackupFile';
import type { FindJobs } from '../parameters/findJobs';
import type { GetFiles } from '../parameters/getFiles';
import type { GetJob } from '../parameters/getJob';
import { type Client, type RequestOptions, type SendRequestOptions, toFormDataFile } from '#/core';
import { z } from 'zod';

/** Cancels all queued jobs. Does not affect jobs that are being processed at the moment. */
export async function cancelAllQueuedJobs(client: Client, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: '/rest/api/backup-restore/jobs/clear-queue',
    method: 'PUT',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Cancels the job. If the job is already cancelled or failed, the method will do nothing. */
export async function cancelJob(client: Client, parameters: CancelJob, options?: RequestOptions): Promise<JobDetails> {
  const config: SendRequestOptions<JobDetails> = {
    url: `/rest/api/backup-restore/jobs/${encodeURIComponent(parameters.jobId)}/cancel`,
    method: 'PUT',
    schema: JobDetailsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Starts the new site backup job. */
export async function createSiteBackupJob(
  client: Client,
  parameters: CreateSiteBackupJob,
  options?: RequestOptions,
): Promise<SiteBackupJobDetails> {
  const config: SendRequestOptions<SiteBackupJobDetails> = {
    url: '/rest/api/backup-restore/backup/site',
    method: 'POST',
    body: {
      skipAttachments: parameters.skipAttachments,
      keepPermanently: parameters.keepPermanently,
      fileNamePrefix: parameters.fileNamePrefix,
    },
    schema: SiteBackupJobDetailsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Starts the new site restore job. */
export async function createSiteRestoreJob(
  client: Client,
  parameters: CreateSiteRestoreJob,
  options?: RequestOptions,
): Promise<SiteRestoreJobDetails> {
  const config: SendRequestOptions<SiteRestoreJobDetails> = {
    url: '/rest/api/backup-restore/restore/site',
    method: 'POST',
    body: {
      filename: parameters.filename,
      skipReindex: parameters.skipReindex,
      fileName: parameters.fileName,
    },
    schema: SiteRestoreJobDetailsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * This resource expects a multipart post. The media-type multipart/form-data is defined in RFC 1867.
 *
 * Most client libraries have classes that make dealing with multipart posts simple.
 *
 * For instance, in Java the Apache HTTP Components library provides a MultiPartEntity that makes it simple to submit a
 * multipart POST.
 *
 * In order to protect against XSRF attacks, because this method accepts multipart/form-data, it has XSRF protection on
 * it. This means you must submit a header of X-Atlassian-Token: nocheck with the request, otherwise it will be
 * blocked.
 *
 * The name of the multipart/form-data parameter that contains attachments must be "file".
 *
 * An example to attach the file:
 *
 * Curl -D- -u admin:admin -X POST -H "X-Atlassian-Token: nocheck" -F file=@myfile.zip
 * http://myhost/rest/api/backup-restore/restore/space/upload
 *
 * .
 */
export async function createSiteRestoreJobForUploadedBackupFile(
  client: Client,
  parameters: CreateSiteRestoreJobForUploadedBackupFile,
  options?: RequestOptions,
): Promise<SiteRestoreJobDetails> {
  const formData = new FormData();
  const items = Array.isArray(parameters.file) ? parameters.file : [parameters.file];

  for (const attachment of items) {
    formData.append('file', await toFormDataFile(attachment), attachment.filename);
  }

  const config: SendRequestOptions<SiteRestoreJobDetails> = {
    url: '/rest/api/backup-restore/restore/site/upload',
    method: 'POST',
    body: formData,
    schema: SiteRestoreJobDetailsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Creates new space backup job and adds it to the queue. */
export async function createSpaceBackupJob(
  client: Client,
  parameters: CreateSpaceBackupJob,
  options?: RequestOptions,
): Promise<SpaceBackupJobDetails> {
  const config: SendRequestOptions<SpaceBackupJobDetails> = {
    url: '/rest/api/backup-restore/backup/space',
    method: 'POST',
    body: {
      spaceKeys: parameters.spaceKeys,
      keepPermanently: parameters.keepPermanently,
      fileNamePrefix: parameters.fileNamePrefix,
    },
    schema: SpaceBackupJobDetailsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Creates new space restore job and adds it to the queue. */
export async function createSpaceRestoreJob(
  client: Client,
  parameters: CreateSpaceRestoreJob,
  options?: RequestOptions,
): Promise<SpaceRestoreJobDetails> {
  const config: SendRequestOptions<SpaceRestoreJobDetails> = {
    url: '/rest/api/backup-restore/restore/space',
    method: 'POST',
    body: {
      filename: parameters.filename,
      skipReindex: parameters.skipReindex,
      fileName: parameters.fileName,
    },
    schema: SpaceRestoreJobDetailsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * This resource expects a multipart post. The media-type multipart/form-data is defined in RFC 1867.
 *
 * Most client libraries have classes that make dealing with multipart posts simple.
 *
 * For instance, in Java the Apache HTTP Components library provides a MultiPartEntity that makes it simple to submit a
 * multipart POST.
 *
 * In order to protect against XSRF attacks, because this method accepts multipart/form-data, it has XSRF protection on
 * it. This means you must submit a header of X-Atlassian-Token: nocheck with the request, otherwise it will be
 * blocked.
 *
 * The name of the multipart/form-data parameter that contains attachments must be "file".
 *
 * An example to attach the file:
 *
 * Curl -D- -u admin:admin -X POST -H "X-Atlassian-Token: nocheck" -F file=@myfile.zip
 * http://myhost/rest/api/backup-restore/restore/space/upload
 *
 * .
 */
export async function createSpaceRestoreJobForUploadedBackupFile(
  client: Client,
  parameters: CreateSpaceRestoreJobForUploadedBackupFile,
  options?: RequestOptions,
): Promise<SpaceRestoreJobDetails> {
  const formData = new FormData();
  const items = Array.isArray(parameters.file) ? parameters.file : [parameters.file];

  for (const attachment of items) {
    formData.append('file', await toFormDataFile(attachment), attachment.filename);
  }

  const config: SendRequestOptions<SpaceRestoreJobDetails> = {
    url: '/rest/api/backup-restore/restore/space/upload',
    method: 'POST',
    body: formData,
    schema: SpaceRestoreJobDetailsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Downloads the backup file for the given job. Requires site admin or space export permissions for all spaces included
 * in the backup job.
 */
export async function downloadBackupFile(
  client: Client,
  parameters: DownloadBackupFile,
  options?: RequestOptions,
): Promise<JobDetails> {
  const config: SendRequestOptions<JobDetails> = {
    url: `/rest/api/backup-restore/jobs/${encodeURIComponent(parameters.jobId)}/download`,
    method: 'GET',
    schema: JobDetailsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Returns jobs based on the filters provided. The user must have permission to see the jobs. */
export async function findJobs(client: Client, parameters?: FindJobs, options?: RequestOptions): Promise<JobDetails[]> {
  const config: SendRequestOptions<JobDetails[]> = {
    url: '/rest/api/backup-restore/jobs',
    method: 'GET',
    searchParams: {
      owner: parameters?.owner,
      spaceKey: parameters?.spaceKey,
      fromDate: parameters?.fromDate,
      jobStates: parameters?.jobStates,
      toDate: parameters?.toDate,
      jobOperation: parameters?.jobOperation,
      limit: parameters?.limit,
      jobScope: parameters?.jobScope,
    },
    schema: z.array(JobDetailsSchema),
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Returns list of information on files in conf-home/restore/(jobScope). */
export async function getFiles(client: Client, parameters?: GetFiles, options?: RequestOptions): Promise<FileInfo[]> {
  const config: SendRequestOptions<FileInfo[]> = {
    url: '/rest/api/backup-restore/restore/files',
    method: 'GET',
    searchParams: {
      jobScope: parameters?.jobScope,
    },
    schema: z.array(FileInfoSchema),
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get job by id. The user must be a sysadmin or the owner of the job. */
export async function getJob(client: Client, parameters: GetJob, options?: RequestOptions): Promise<JobDetails> {
  const config: SendRequestOptions<JobDetails> = {
    url: `/rest/api/backup-restore/jobs/${encodeURIComponent(parameters.jobId)}`,
    method: 'GET',
    schema: JobDetailsSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
