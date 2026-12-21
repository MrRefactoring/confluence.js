import { UserKeySchema, type UserKey } from '../models/userKey';
import { LongTaskSubmissionSchema, type LongTaskSubmission } from '../models/longTaskSubmission';
import type { ChangePassword } from '../parameters/changePassword';
import type { CreateUser } from '../parameters/createUser';
import type { UpdateUser } from '../parameters/updateUser';
import type { DeleteUser } from '../parameters/deleteUser';
import type { DisableUser } from '../parameters/disableUser';
import type { EnableUser } from '../parameters/enableUser';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Change the password for the user identified by the username.
 *
 * **Validation rules** :
 *
 * - The new password should not be null or blank.
 */
export async function changePassword(
  client: Client,
  parameters: ChangePassword,
  options?: RequestOptions,
): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/admin/user/${encodeURIComponent(parameters.username)}/password`,
    method: 'POST',
    body: {
      password: parameters.password,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * One of the following options could be used:
 *
 * 1. Create a user with a specified password. The userName, fullName, email and password needs to be specified.
 * 2. Create a user with an email notification to the user. The userName, fullName, email and notifyViaEmail (true) needs
 *    to be specified.
 *
 * **Requirements**:
 *
 * - The userName should not be null or blank
 * - The userName should not contain any of these characters \ , + < > ' "
 * - The userName should not contain any whitespace characters
 * - The userName should not be "anonymous"
 * - The userName should not contain any upper case characters
 * - The fullName should not be null or blank
 * - The fullName should not contain any of these characters
 * - The fullName should not be "anonymous"
 * - The email should not be null or blank
 * - The email should be a valid email address
 * - If notifyViaEmail is false then the password should not be null or blank
 * - If notifyViaEmail is true then the password should not be specified
 */
export async function createUser(client: Client, parameters: CreateUser, options?: RequestOptions): Promise<UserKey> {
  const config: SendRequestOptions<UserKey> = {
    url: '/rest/api/admin/user',
    method: 'POST',
    body: {
      userName: parameters.userName,
      fullName: parameters.fullName,
      email: parameters.email,
      password: parameters.password,
      notifyViaEmail: parameters.notifyViaEmail,
    },
    schema: UserKeySchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Updates the user identified by the username. The following fields can be updated: email, full name.
 * "**Requirements**:
 *
 * - The fullName should not be blank
 * - The fullName should not contain any forbidden characters (< or >)
 * - The fullName should not be anonymous (in english or other system locale)
 * - The email should not be blank
 * - The email should be a valid email address
 */
export async function updateUser(client: Client, parameters: UpdateUser, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/admin/user/${encodeURIComponent(parameters.username)}`,
    method: 'PUT',
    body: {
      fullName: parameters.fullName,
      email: parameters.email,
      currentPassword: parameters.currentPassword,
    },
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Deletes the given User identified by username. This action is processed asynchronously. */
export async function deleteUser(
  client: Client,
  parameters: DeleteUser,
  options?: RequestOptions,
): Promise<LongTaskSubmission> {
  const config: SendRequestOptions<LongTaskSubmission> = {
    url: `/rest/api/admin/user/${encodeURIComponent(parameters.username)}`,
    method: 'DELETE',
    schema: LongTaskSubmissionSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Disables the given User identified by username. This method is idempotent i.e. if the user is already disabled then
 * no action will be taken.
 */
export async function disableUser(client: Client, parameters: DisableUser, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/admin/user/${encodeURIComponent(parameters.username)}/disable`,
    method: 'PUT',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/**
 * Enables the given User identified by username. This method is idempotent i.e. if the user is already enabled then no
 * action will be taken.
 */
export async function enableUser(client: Client, parameters: EnableUser, options?: RequestOptions): Promise<void> {
  const config: SendRequestOptions<void> = {
    url: `/rest/api/admin/user/${encodeURIComponent(parameters.username)}/enable`,
    method: 'PUT',
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}
