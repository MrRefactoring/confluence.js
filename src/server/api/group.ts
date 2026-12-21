import { requestPages, type PaginatedResponse } from '#/core/paginatedResponse';
import { AncestorGroupsSchema, type AncestorGroups } from '../models/ancestorGroups';
import { AncestorGroupsByGroupNameSchema, type AncestorGroupsByGroupName } from '../models/ancestorGroupsByGroupName';
import { GroupSchema, type Group } from '../models/group';
import { GroupsSchema, type Groups } from '../models/groups';
import { MembersSchema, type Members } from '../models/members';
import { MembersByGroupNameSchema, type MembersByGroupName } from '../models/membersByGroupName';
import { NestedGroupMembersSchema, type NestedGroupMembers } from '../models/nestedGroupMembers';
import {
  NestedGroupMembersByGroupNameSchema,
  type NestedGroupMembersByGroupName,
} from '../models/nestedGroupMembersByGroupName';
import { ParentGroupsSchema, type ParentGroups } from '../models/parentGroups';
import { ParentGroupsByGroupNameSchema, type ParentGroupsByGroupName } from '../models/parentGroupsByGroupName';
import type { GetAncestorGroups } from '../parameters/getAncestorGroups';
import type { GetAncestorGroupsByGroupName } from '../parameters/getAncestorGroupsByGroupName';
import type { GetGroup } from '../parameters/getGroup';
import type { GetGroupByGroupName } from '../parameters/getGroupByGroupName';
import type { GetGroups } from '../parameters/getGroups';
import type { GetMembers } from '../parameters/getMembers';
import type { GetMembersByGroupName } from '../parameters/getMembersByGroupName';
import type { GetNestedGroupMembers } from '../parameters/getNestedGroupMembers';
import type { GetNestedGroupMembersByGroupName } from '../parameters/getNestedGroupMembersByGroupName';
import type { GetParentGroups } from '../parameters/getParentGroups';
import type { GetParentGroupsByGroupName } from '../parameters/getParentGroupsByGroupName';
import type { Client, RequestOptions, SendRequestOptions } from '#/core';

/**
 * Get a collection of the specified group's direct parent groups and all its ancestors (i.e. the parents of its
 * parents, and so on)
 */
export function getAncestorGroups(
  client: Client,
  parameters: GetAncestorGroups,
  options?: RequestOptions,
): PaginatedResponse<AncestorGroups> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetAncestorGroups;

      const config: SendRequestOptions<AncestorGroups> = {
        url: `/rest/api/group/${encodeURIComponent(parameters.groupName)}/groupancestor`,
        method: 'GET',
        searchParams: {
          limit: parameters.limit,
          start: parameters.start,
        },
        schema: AncestorGroupsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/**
 * Get a collection of the specified group's direct parent groups and all its ancestors (i.e. the parents of its
 * parents, and so on)
 */
export function getAncestorGroupsByGroupName(
  client: Client,
  parameters?: GetAncestorGroupsByGroupName,
  options?: RequestOptions,
): PaginatedResponse<AncestorGroupsByGroupName> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetAncestorGroupsByGroupName;

      const config: SendRequestOptions<AncestorGroupsByGroupName> = {
        url: '/rest/api/group/groupancestor',
        method: 'GET',
        searchParams: {
          groupName: parameters.groupName,
          limit: parameters.limit,
          start: parameters.start,
        },
        schema: AncestorGroupsByGroupNameSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/** Get the user group with the group name */
export async function getGroup(client: Client, parameters: GetGroup, options?: RequestOptions): Promise<Group> {
  const config: SendRequestOptions<Group> = {
    url: `/rest/api/group/${encodeURIComponent(parameters.groupName)}`,
    method: 'GET',
    searchParams: {
      expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
    },
    schema: GroupSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get the user group with the group name */
export async function getGroupByGroupName(
  client: Client,
  parameters?: GetGroupByGroupName,
  options?: RequestOptions,
): Promise<Group> {
  const config: SendRequestOptions<Group> = {
    url: '/rest/api/group/info',
    method: 'GET',
    searchParams: {
      expand: Array.isArray(parameters?.expand) ? parameters.expand.join(',') : parameters?.expand,
      groupName: parameters?.groupName,
    },
    schema: GroupSchema,
    signal: options?.signal,
  };

  return await client.sendRequest(config);
}

/** Get a paginated collection of user groups */
export function getGroups(client: Client, parameters?: GetGroups, options?: RequestOptions): PaginatedResponse<Groups> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetGroups;

      const config: SendRequestOptions<Groups> = {
        url: '/rest/api/group',
        method: 'GET',
        searchParams: {
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
          limit: parameters.limit,
          start: parameters.start,
        },
        schema: GroupsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/** **You need admin permissions to use this endpoint.** Get a paginated collection of users in the given group. */
export function getMembers(
  client: Client,
  parameters: GetMembers,
  options?: RequestOptions,
): PaginatedResponse<Members> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetMembers;

      const config: SendRequestOptions<Members> = {
        url: `/rest/api/group/${encodeURIComponent(parameters.groupName)}/member`,
        method: 'GET',
        searchParams: {
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
          limit: parameters.limit,
          start: parameters.start,
        },
        schema: MembersSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/** **You need admin permissions to use this endpoint.** Get a paginated collection of users in the given group. */
export function getMembersByGroupName(
  client: Client,
  parameters?: GetMembersByGroupName,
  options?: RequestOptions,
): PaginatedResponse<MembersByGroupName> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetMembersByGroupName;

      const config: SendRequestOptions<MembersByGroupName> = {
        url: '/rest/api/group/member',
        method: 'GET',
        searchParams: {
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
          groupName: parameters.groupName,
          limit: parameters.limit,
          start: parameters.start,
        },
        schema: MembersByGroupNameSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/** Get a collection of child groups of the given group */
export function getNestedGroupMembers(
  client: Client,
  parameters: GetNestedGroupMembers,
  options?: RequestOptions,
): PaginatedResponse<NestedGroupMembers> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetNestedGroupMembers;

      const config: SendRequestOptions<NestedGroupMembers> = {
        url: `/rest/api/group/${encodeURIComponent(parameters.groupName)}/groupmember`,
        method: 'GET',
        searchParams: {
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
          limit: parameters.limit,
          start: parameters.start,
        },
        schema: NestedGroupMembersSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/** Get a collection of child groups of the given group */
export function getNestedGroupMembersByGroupName(
  client: Client,
  parameters?: GetNestedGroupMembersByGroupName,
  options?: RequestOptions,
): PaginatedResponse<NestedGroupMembersByGroupName> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetNestedGroupMembersByGroupName;

      const config: SendRequestOptions<NestedGroupMembersByGroupName> = {
        url: '/rest/api/group/groupmember',
        method: 'GET',
        searchParams: {
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
          groupName: parameters.groupName,
          limit: parameters.limit,
          start: parameters.start,
        },
        schema: NestedGroupMembersByGroupNameSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/** Get a collection of the given group's immediate parent groups */
export function getParentGroups(
  client: Client,
  parameters: GetParentGroups,
  options?: RequestOptions,
): PaginatedResponse<ParentGroups> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetParentGroups;

      const config: SendRequestOptions<ParentGroups> = {
        url: `/rest/api/group/${encodeURIComponent(parameters.groupName)}/groupparent`,
        method: 'GET',
        searchParams: {
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
          limit: parameters.limit,
          start: parameters.start,
        },
        schema: ParentGroupsSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}

/** Get a collection of the given group's immediate parent groups */
export function getParentGroupsByGroupName(
  client: Client,
  parameters?: GetParentGroupsByGroupName,
  options?: RequestOptions,
): PaginatedResponse<ParentGroupsByGroupName> {
  return requestPages(
    parameters,
    async input => {
      const parameters = input as GetParentGroupsByGroupName;

      const config: SendRequestOptions<ParentGroupsByGroupName> = {
        url: '/rest/api/group/groupparent',
        method: 'GET',
        searchParams: {
          expand: Array.isArray(parameters.expand) ? parameters.expand.join(',') : parameters.expand,
          groupName: parameters.groupName,
          limit: parameters.limit,
          start: parameters.start,
        },
        schema: ParentGroupsByGroupNameSchema,
        signal: options?.signal,
      };

      return await client.sendRequest(config);
    },
    options?.signal,
  );
}
