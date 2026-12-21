import { requestPages, type PaginatedResponse } from '#/core/paginatedResponse';
import { AttachmentsSchema, type Attachments } from '../models/attachments';
import { ContentSchema, type Content } from '../models/content';
import { AttachmentExtractedTextSchema, type AttachmentExtractedText } from '../models/attachmentExtractedText';
import type { GetAttachments } from '../parameters/getAttachments';
import type { CreateAttachments } from '../parameters/createAttachments';
import type { GetAttachmentExtractedText } from '../parameters/getAttachmentExtractedText';
import type { MoveAttachment } from '../parameters/moveAttachment';
import type { UpdateAttachment } from '../parameters/updateAttachment';
import type { RemoveAttachment } from '../parameters/removeAttachment';
import type { RemoveAttachmentVersion } from '../parameters/removeAttachmentVersion';
import type { UpdateAttachmentData } from '../parameters/updateAttachmentData';
import { type Client, type RequestOptions, type SendRequestOptions, toFormDataFile } from '#/core';

/** Returns a paginated list of attachment Content entities within a single container. */
export function getAttachments(
  client: Client,
  parameters: GetAttachments,
  options?: RequestOptions,
): PaginatedResponse<Attachments> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetAttachments;

      const config: SendRequestOptions<Attachments> = {
        url: `/rest/api/content/${encodeURIComponent(parameters.id)}/child/attachment`,
        method: 'GET',
        searchParams: {
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
          filename: parameters.filename,
          limit: parameters.limit,
          start: parameters.start,
          mediaType: Array.isArray(parameters.mediaType) ? parameters.mediaType.join(',') : parameters.mediaType,
        },
        schema: AttachmentsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Add one or more attachments to a Confluence Content entity, with optional comments.
 *
 * **Comments are optional**, but if included there must be as many comments as there are files, and the comments must
 * be in the same order as the files.
 *
 * This resource expects a multipart post. The media-type multipart/form-data is defined in RFC 1867. Most client
 * libraries have classes that make dealing with multipart posts simple. For instance, in Java the Apache HTTP
 * Components library provides a `MultiPartEntity` that makes it simple to submit a multipart POST.
 *
 * In order to protect against XSRF attacks, because this method accepts multipart/form-data, it has XSRF protection on
 * it. This means you must submit a header of `X-Atlassian-Token: nocheck` with the request, otherwise it will be
 * blocked.
 *
 * The name of the multipart/form-data parameter that contains attachments must be 'file'.
 */
export async function createAttachments(
  client: Client,
  parameters: CreateAttachments,
  options?: RequestOptions,
): Promise<Content> {
  const formData = new FormData();
  const items = Array.isArray(parameters.attachments) ? parameters.attachments : [parameters.attachments];
  const hasTextField0 = items.some(attachment => attachment['minorEdit'] !== undefined);
  const hasTextField1 = items.some(attachment => attachment['comment'] !== undefined);

  for (const attachment of items) {
    formData.append('file', await toFormDataFile(attachment), attachment.filename);

    if (hasTextField0) {
      formData.append('minorEdit', String(attachment['minorEdit'] ?? false));
    }

    if (hasTextField1) {
      formData.append('comment', String(attachment['comment'] ?? ''));
    }
  }

  const config: SendRequestOptions<Content> = {
    url: `/rest/api/content/${encodeURIComponent(parameters.id)}/child/attachment`,
    method: 'POST',
    searchParams: {
      expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
      allowDuplicated: parameters.allowDuplicated,
      status: parameters.status,
    },
    body: formData,
    schema: ContentSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

export async function getAttachmentExtractedText(
  client: Client,
  parameters: GetAttachmentExtractedText,
  options?: RequestOptions,
): Promise<AttachmentExtractedText | undefined> {
  const config: SendRequestOptions<AttachmentExtractedText> = {
    url: `/rest/api/content/${encodeURIComponent(parameters.id)}/child/attachment/${encodeURIComponent(parameters.attachmentId)}/extractedtext`,
    method: 'GET',
    searchParams: {
      limit: parameters.limit,
    },
    schema: AttachmentExtractedTextSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Move an attachment to a different content entity object.
 *
 * **When moving the attachment**, the name of the attachment can be updated as well.
 *
 * In order to protect against XSRF attacks, because this method accepts multipart/form-data, it has XSRF protection on
 * it. This means you must submit a header of `X-Atlassian-Token: nocheck` with the request, otherwise it will be
 * blocked.
 *
 * A simple example to move an attachment with id "456" in a container with id "123" to a container with "789":
 *
 * `curl -D- -u admin:admin -X POST -H "X-Atlassian-Token: nocheck"
 * "http://myhost/rest/api/content/123/child/attachment/456/move?newContentId=789"`
 *
 * An example to move the same file, while also renaming it to "my-new-name":
 *
 * `curl -D- -u admin:admin -X POST -H "X-Atlassian-Token: nocheck"
 * "http://myhost/rest/api/content/123/child/attachment/456/move?newContentId=789&newName=my-new-name"`
 *
 * This can also be used to only rename an attachment:
 *
 * `curl -D- -u admin:admin -X POST -H "X-Atlassian-Token: nocheck"
 * "http://myhost/rest/api/content/123/child/attachment/456/move?newContentId=123&newName=my-new-name"`
 */
export async function moveAttachment(
  client: Client,
  parameters: MoveAttachment,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/content/${encodeURIComponent(parameters.id)}/child/attachment/${encodeURIComponent(parameters.attachmentId)}/move`,
    method: 'POST',
    searchParams: {
      newName: parameters.newName,
      newContentId: parameters.newContentId,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Update the non-binary data of an attachment.This resource can be used to update an attachment's filename, media-type,
 * comment, and parent container.
 */
export async function updateAttachment(
  client: Client,
  parameters: UpdateAttachment,
  options?: RequestOptions,
): Promise<Content> {
  const config: SendRequestOptions<Content> = {
    url: `/rest/api/content/${encodeURIComponent(parameters.id)}/child/attachment/${encodeURIComponent(parameters.attachmentId)}`,
    method: 'PUT',
    body: parameters.body,
    schema: ContentSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * This method will delete the attachment identified by attachmentId.
 *
 * It returns a boolean response indicating whether the operation was successful or not. If the specified attachment or
 * version does not exist, or if the user does not have permission to remove the attachment, appropriate exceptions are
 * thrown and mapped to their corresponding HTTP responses.
 */
export async function removeAttachment(
  client: Client,
  parameters: RemoveAttachment,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/content/${encodeURIComponent(parameters.id)}/child/attachment/${encodeURIComponent(parameters.attachmentId)}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * This method will delete the specified version of an attachment identified by attachmentId and version.
 *
 * If the operation is successful, it returns a response indicating that no content is returned. If the specified
 * attachment or version does not exist, or if the user does not have permission to remove the attachment, appropriate
 * exceptions are thrown and mapped to their corresponding HTTP responses.
 */
export async function removeAttachmentVersion(
  client: Client,
  parameters: RemoveAttachmentVersion,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/content/${encodeURIComponent(parameters.id)}/child/attachment/${encodeURIComponent(parameters.attachmentId)}/version/${encodeURIComponent(parameters.version)}`,
    method: 'DELETE',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Update the binary data of an Attachment, and optionally the comment and the minor edit field.
 *
 * This adds a new version of the attachment, containing the new binary data, filename, and content-type.
 *
 * **When updating the binary data of an attachment**, the comment related to it together with the field that specifies
 * if it's a minor edit can be updated as well, but are not required.
 *
 * If an update is considered to be a minor edit, notifications will not be sent to the watchers of that content.
 *
 * This resource expects a multipart post. The media-type multipart/form-data is defined in RFC 1867. Most client
 * libraries have classes that make dealing with multipart posts simple. For instance, in Java the Apache HTTP
 * Components library provides a `MultiPartEntity` that makes it simple to submit a multipart POST.
 *
 * In order to protect against XSRF attacks, because this method accepts multipart/form-data, it has XSRF protection on
 * it. This means you must submit a header of `X-Atlassian-Token: nocheck` with the request, otherwise it will be
 * blocked.
 *
 * The name of the multipart/form-data parameter that contains attachments must be 'file'.
 */
export async function updateAttachmentData(
  client: Client,
  parameters: UpdateAttachmentData,
  options?: RequestOptions,
): Promise<Content> {
  const formData = new FormData();
  const items = Array.isArray(parameters.attachment) ? parameters.attachment : [parameters.attachment];
  const hasTextField0 = items.some(attachment => attachment['minorEdit'] !== undefined);
  const hasTextField1 = items.some(attachment => attachment['comment'] !== undefined);

  for (const attachment of items) {
    formData.append('file', await toFormDataFile(attachment), attachment.filename);

    if (hasTextField0) {
      formData.append('minorEdit', String(attachment['minorEdit'] ?? false));
    }

    if (hasTextField1) {
      formData.append('comment', String(attachment['comment'] ?? ''));
    }
  }

  const config: SendRequestOptions<Content> = {
    url: `/rest/api/content/${encodeURIComponent(parameters.id)}/child/attachment/${encodeURIComponent(parameters.attachmentId)}/data`,
    method: 'POST',
    body: formData,
    schema: ContentSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
