import type { PaginatedResponse } from '#/core/paginatedResponse';
import { type ClientConfig, type Client, type RequestOptions, createClient } from '#/core';
import * as accessMode from './api/accessMode';
import * as adminGroup from './api/adminGroup';
import * as adminSpace from './api/adminSpace';
import * as adminUser from './api/adminUser';
import * as adminUsers from './api/adminUsers';
import * as attachments from './api/attachments';
import * as backupAndRestore from './api/backupAndRestore';
import * as bulkPageOperations from './api/bulkPageOperations';
import * as category from './api/category';
import * as childContent from './api/childContent';
import * as clusterInformation from './api/clusterInformation';
import * as contentBlueprint from './api/contentBlueprint';
import * as contentBody from './api/contentBody';
import * as contentLabels from './api/contentLabels';
import * as contentProperty from './api/contentProperty';
import * as contentResource from './api/contentResource';
import * as contentRestrictions from './api/contentRestrictions';
import * as contentVersion from './api/contentVersion';
import * as contentWatchers from './api/contentWatchers';
import * as contentDescendant from './api/contentDescendant';
import * as globalColorScheme from './api/globalColorScheme';
import * as globalPermissions from './api/globalPermissions';
import * as webhooks from './api/webhooks';
import * as group from './api/group';
import * as indexManagement from './api/indexManagement';
import * as instanceMetrics from './api/instanceMetrics';
import * as label from './api/label';
import * as longTask from './api/longTask';
import * as search from './api/search';
import * as serverInformation from './api/serverInformation';
import * as spaceColorScheme from './api/spaceColorScheme';
import * as spaceLabel from './api/spaceLabel';
import * as spacePermissions from './api/spacePermissions';
import * as spaceProperty from './api/spaceProperty';
import * as space from './api/space';
import * as spaceWatchers from './api/spaceWatchers';
import * as userGroup from './api/userGroup';
import * as user from './api/user';
import * as userWatch from './api/userWatch';
import type {
  CreateGroup,
  DeleteGroup,
  CreatePersonalSpace,
  ChangePassword,
  CreateUser,
  UpdateUser,
  DeleteUser,
  DisableUser,
  EnableUser,
  GetActiveUsers,
  GetAttachments,
  CreateAttachments,
  GetAttachmentExtractedText,
  MoveAttachment,
  UpdateAttachment,
  RemoveAttachment,
  RemoveAttachmentVersion,
  UpdateAttachmentData,
  CancelJob,
  CreateSiteBackupJob,
  CreateSiteRestoreJob,
  CreateSiteRestoreJobForUploadedBackupFile,
  CreateSpaceBackupJob,
  CreateSpaceRestoreJob,
  CreateSpaceRestoreJobForUploadedBackupFile,
  DownloadBackupFile,
  FindJobs,
  GetFiles,
  GetJob,
  BulkDeletePages,
  GetChildren,
  GetDeletableDescendantCounts,
  GetRootPages,
  PreviewBulkDelete,
  AddCategory,
  RemoveCategory,
  GetContentChildren,
  GetChildrenOfType,
  GetContentComments,
  GetClusterNodeStatuses,
  PublishLegacyDraft,
  PublishSharedDraft,
  ConvertContentBody,
  GetContentLabels,
  AddLabels,
  DeleteLabelWithQueryParam,
  DeleteLabel,
  GetContentProperties,
  CreateContentProperty,
  GetContentProperty,
  CreateContentPropertyByKey,
  UpdateContentProperty,
  DeleteContentProperty,
  GetContent,
  CreateContent,
  GetContentById,
  DeleteContent,
  GetHistory,
  GetMacroBodyByMacroId,
  ScanContent,
  SearchContentByCQL,
  UpdateContent,
  GetRestrictionsByOperation,
  GetRestrictionsForOperation,
  GetRelevantViewRestrictions,
  UpdateRestrictions,
  DeleteContentHistory,
  GetContentWatchers,
  CountDescendantPages,
  GetDescendants,
  GetDescendantsOfType,
  UpdateColorScheme,
  SetPermissions,
  GetPermissionsGrantedToGroup,
  GetPermissionsGrantedToUser,
  GrantPermissionsToAnonymousUsers,
  GrantPermissionsToGroup,
  GrantPermissionsToUnlicensedUsers,
  GrantPermissionsToUser,
  RevokePermissionsFromAnonymousUsers,
  RevokePermissionsFromGroup,
  RevokePermissionsFromUnlicensedUsers,
  RevokePermissionsFromUser,
  FindWebhooks,
  CreateWebhook,
  GetWebhook,
  UpdateWebhook,
  DeleteWebhook,
  GetLatestInvocation,
  GetStatistics,
  GetStatisticsSummary,
  TestWebhook,
  GetAncestorGroups,
  GetAncestorGroupsByGroupName,
  GetGroup,
  GetGroupByGroupName,
  GetGroups,
  GetMembers,
  GetMembersByGroupName,
  GetNestedGroupMembers,
  GetNestedGroupMembersByGroupName,
  GetParentGroups,
  GetParentGroupsByGroupName,
  Reindex,
  GetLabels,
  GetPopularLabels,
  GetRecentLabels,
  GetRelatedLabels,
  GetTask,
  GetTasks,
  SearchByCQL,
  GetColorSchemeType,
  UpdateColorSchemeType,
  GetSpaceColorScheme,
  UpdateSpaceColorScheme,
  ResetSpaceColorScheme,
  GetSpaceLabels,
  GetPopularSpaceLabels,
  GetRecentSpaceLabels,
  GetRelatedSpaceLabels,
  GetAllSpacePermissions,
  SetSpacePermissions,
  GetSpacePermissionsGrantedToAnonymousUsers,
  GetSpacePermissionsGrantedToGroup,
  GetSpacePermissionsGrantedToUser,
  GrantSpacePermissionsToAnonymousUsers,
  GrantSpacePermissionsToGroup,
  GrantSpacePermissionsToUser,
  RevokePermissionsFromAnonymousUser,
  RevokeSpacePermissionsFromGroup,
  RevokeSpacePermissionsFromUser,
  GetSpaceProperties,
  CreateSpaceProperty,
  GetSpaceProperty,
  CreateSpacePropertyByKey,
  UpdateSpaceProperty,
  DeleteSpaceProperty,
  ArchiveSpace,
  GetSpaceContent,
  GetSpaceTrash,
  EmptySpaceTrash,
  GetSpaceContentByType,
  CreateCurrentUserPersonalSpace,
  CreatePrivateSpace,
  GetSpaces,
  CreateSpace,
  GetSpace,
  UpdateSpace,
  DeleteSpace,
  RestoreSpace,
  GetSpaceWatchers,
  AddUserToGroup,
  RemoveUserFromGroup,
  ChangeCurrentUserPassword,
  GetAnonymousUser,
  GetCurrentUser,
  UpdateCurrentUser,
  GetUserGroups,
  GetUser,
  GetUsers,
  UpdateUserSettings,
  IsWatchingContent,
  AddContentWatcher,
  RemoveContentWatcher,
  IsWatchingSpace,
  AddSpaceWatch,
  RemoveSpaceWatch,
} from './parameters';
import type {
  Group,
  Space,
  UserKey,
  LongTaskSubmission,
  ActiveUsers,
  Attachments,
  Content,
  AttachmentExtractedText,
  JobDetails,
  SiteBackupJobDetails,
  SiteRestoreJobDetails,
  SpaceBackupJobDetails,
  SpaceRestoreJobDetails,
  FileInfo,
  ContentChildren,
  ChildrenOfType,
  ContentComments,
  ClusterNodeStatuses,
  ContentBody,
  ContentLabels,
  LabelsAdd,
  ContentProperties,
  JsonContentProperty,
  ContentGet,
  History,
  MacroInstance,
  ScanContent as ScanContentModel,
  ContentByCQL,
  MockRestrictionsResponse,
  OperationRestriction,
  RestrictionsUpdate,
  ContentWatchers,
  Descendants,
  DescendantsOfType,
  ColorSchemeThemeBasedModel,
  GlobalPermission,
  FindWebhooks as FindWebhooksModel,
  Webhook,
  RestWebhook,
  DetailedInvocation,
  RestInvocationHistory,
  AncestorGroups,
  AncestorGroupsByGroupName,
  Groups,
  Members,
  MembersByGroupName,
  NestedGroupMembers,
  NestedGroupMembersByGroupName,
  ParentGroups,
  ParentGroupsByGroupName,
  ReIndexTaskEntity,
  MessageResponse,
  InstanceMetrics,
  LabelsGet,
  PopularLabels,
  RecentLabels,
  RelatedLabels,
  LongTaskStatus,
  Tasks,
  ByCQL,
  ServerInformation,
  SpaceColorSchemeTypeModel,
  SpaceLabels,
  PopularSpaceLabels,
  RecentSpaceLabels,
  RelatedSpaceLabels,
  SpacePermission,
  SpaceProperties,
  JsonSpaceProperty,
  SpaceContent,
  SpaceTrash,
  SpaceContentByType,
  Spaces,
  SpaceWatchers,
  Person,
  UserGroups,
  Users,
  ContentWatch,
  SpaceWatch,
} from './models';

export function createServerClient(clientConfig: ClientConfig | Client) {
  const client = createClient(clientConfig);

  return {
    accessMode: {
      getAccessModeStatus: (options?: RequestOptions): Promise<void> => accessMode.getAccessModeStatus(client, options),
    },
    adminGroup: {
      createGroup: (parameters: CreateGroup, options?: RequestOptions): Promise<Group> =>
        adminGroup.createGroup(client, parameters, options),
      deleteGroup: (parameters: DeleteGroup, options?: RequestOptions): Promise<void> =>
        adminGroup.deleteGroup(client, parameters, options),
    },
    adminSpace: {
      createPersonalSpace: (parameters: CreatePersonalSpace, options?: RequestOptions): Promise<Space> =>
        adminSpace.createPersonalSpace(client, parameters, options),
    },
    adminUser: {
      changePassword: (parameters: ChangePassword, options?: RequestOptions): Promise<void> =>
        adminUser.changePassword(client, parameters, options),
      createUser: (parameters: CreateUser, options?: RequestOptions): Promise<UserKey> =>
        adminUser.createUser(client, parameters, options),
      updateUser: (parameters: UpdateUser, options?: RequestOptions): Promise<void> =>
        adminUser.updateUser(client, parameters, options),
      deleteUser: (parameters: DeleteUser, options?: RequestOptions): Promise<LongTaskSubmission> =>
        adminUser.deleteUser(client, parameters, options),
      disableUser: (parameters: DisableUser, options?: RequestOptions): Promise<void> =>
        adminUser.disableUser(client, parameters, options),
      enableUser: (parameters: EnableUser, options?: RequestOptions): Promise<void> =>
        adminUser.enableUser(client, parameters, options),
    },
    adminUsers: {
      getActiveUsers: (parameters?: GetActiveUsers, options?: RequestOptions): PaginatedResponse<ActiveUsers> =>
        adminUsers.getActiveUsers(client, parameters, options),
    },
    attachments: {
      getAttachments: (parameters: GetAttachments, options?: RequestOptions): PaginatedResponse<Attachments> =>
        attachments.getAttachments(client, parameters, options),
      createAttachments: (parameters: CreateAttachments, options?: RequestOptions): Promise<Content> =>
        attachments.createAttachments(client, parameters, options),
      getAttachmentExtractedText: (
        parameters: GetAttachmentExtractedText,
        options?: RequestOptions,
      ): Promise<AttachmentExtractedText | undefined> =>
        attachments.getAttachmentExtractedText(client, parameters, options),
      moveAttachment: (parameters: MoveAttachment, options?: RequestOptions): Promise<void> =>
        attachments.moveAttachment(client, parameters, options),
      updateAttachment: (parameters: UpdateAttachment, options?: RequestOptions): Promise<Content> =>
        attachments.updateAttachment(client, parameters, options),
      removeAttachment: (parameters: RemoveAttachment, options?: RequestOptions): Promise<void> =>
        attachments.removeAttachment(client, parameters, options),
      removeAttachmentVersion: (parameters: RemoveAttachmentVersion, options?: RequestOptions): Promise<void> =>
        attachments.removeAttachmentVersion(client, parameters, options),
      updateAttachmentData: (parameters: UpdateAttachmentData, options?: RequestOptions): Promise<Content> =>
        attachments.updateAttachmentData(client, parameters, options),
    },
    backupAndRestore: {
      cancelAllQueuedJobs: (options?: RequestOptions): Promise<void> =>
        backupAndRestore.cancelAllQueuedJobs(client, options),
      cancelJob: (parameters: CancelJob, options?: RequestOptions): Promise<JobDetails> =>
        backupAndRestore.cancelJob(client, parameters, options),
      createSiteBackupJob: (parameters: CreateSiteBackupJob, options?: RequestOptions): Promise<SiteBackupJobDetails> =>
        backupAndRestore.createSiteBackupJob(client, parameters, options),
      createSiteRestoreJob: (
        parameters: CreateSiteRestoreJob,
        options?: RequestOptions,
      ): Promise<SiteRestoreJobDetails> => backupAndRestore.createSiteRestoreJob(client, parameters, options),
      createSiteRestoreJobForUploadedBackupFile: (
        parameters: CreateSiteRestoreJobForUploadedBackupFile,
        options?: RequestOptions,
      ): Promise<SiteRestoreJobDetails> =>
        backupAndRestore.createSiteRestoreJobForUploadedBackupFile(client, parameters, options),
      createSpaceBackupJob: (
        parameters: CreateSpaceBackupJob,
        options?: RequestOptions,
      ): Promise<SpaceBackupJobDetails> => backupAndRestore.createSpaceBackupJob(client, parameters, options),
      createSpaceRestoreJob: (
        parameters: CreateSpaceRestoreJob,
        options?: RequestOptions,
      ): Promise<SpaceRestoreJobDetails> => backupAndRestore.createSpaceRestoreJob(client, parameters, options),
      createSpaceRestoreJobForUploadedBackupFile: (
        parameters: CreateSpaceRestoreJobForUploadedBackupFile,
        options?: RequestOptions,
      ): Promise<SpaceRestoreJobDetails> =>
        backupAndRestore.createSpaceRestoreJobForUploadedBackupFile(client, parameters, options),
      downloadBackupFile: (parameters: DownloadBackupFile, options?: RequestOptions): Promise<JobDetails> =>
        backupAndRestore.downloadBackupFile(client, parameters, options),
      findJobs: (parameters?: FindJobs, options?: RequestOptions): Promise<JobDetails[]> =>
        backupAndRestore.findJobs(client, parameters, options),
      getFiles: (parameters?: GetFiles, options?: RequestOptions): Promise<FileInfo[]> =>
        backupAndRestore.getFiles(client, parameters, options),
      getJob: (parameters: GetJob, options?: RequestOptions): Promise<JobDetails> =>
        backupAndRestore.getJob(client, parameters, options),
    },
    bulkPageOperations: {
      bulkDeletePages: (parameters: BulkDeletePages, options?: RequestOptions): Promise<unknown> =>
        bulkPageOperations.bulkDeletePages(client, parameters, options),
      getChildren: (parameters: GetChildren, options?: RequestOptions): Promise<unknown> =>
        bulkPageOperations.getChildren(client, parameters, options),
      getDeletableDescendantCounts: (
        parameters: GetDeletableDescendantCounts,
        options?: RequestOptions,
      ): Promise<unknown> => bulkPageOperations.getDeletableDescendantCounts(client, parameters, options),
      getDeleteLimits: (options?: RequestOptions): Promise<unknown> =>
        bulkPageOperations.getDeleteLimits(client, options),
      getRootPages: (parameters: GetRootPages, options?: RequestOptions): Promise<unknown> =>
        bulkPageOperations.getRootPages(client, parameters, options),
      previewBulkDelete: (parameters: PreviewBulkDelete, options?: RequestOptions): Promise<unknown> =>
        bulkPageOperations.previewBulkDelete(client, parameters, options),
    },
    category: {
      addCategory: (parameters: AddCategory, options?: RequestOptions): Promise<void> =>
        category.addCategory(client, parameters, options),
      removeCategory: (parameters: RemoveCategory, options?: RequestOptions): Promise<void> =>
        category.removeCategory(client, parameters, options),
    },
    childContent: {
      getContentChildren: (
        parameters: GetContentChildren,
        options?: RequestOptions,
      ): PaginatedResponse<ContentChildren> => childContent.getContentChildren(client, parameters, options),
      getChildrenOfType: (parameters: GetChildrenOfType, options?: RequestOptions): PaginatedResponse<ChildrenOfType> =>
        childContent.getChildrenOfType(client, parameters, options),
      getContentComments: (
        parameters: GetContentComments,
        options?: RequestOptions,
      ): PaginatedResponse<ContentComments> => childContent.getContentComments(client, parameters, options),
    },
    clusterInformation: {
      getClusterNodeStatuses: (
        parameters?: GetClusterNodeStatuses,
        options?: RequestOptions,
      ): PaginatedResponse<ClusterNodeStatuses> =>
        clusterInformation.getClusterNodeStatuses(client, parameters, options),
    },
    contentBlueprint: {
      publishLegacyDraft: (parameters: PublishLegacyDraft, options?: RequestOptions): Promise<Content> =>
        contentBlueprint.publishLegacyDraft(client, parameters, options),
      publishSharedDraft: (parameters: PublishSharedDraft, options?: RequestOptions): Promise<Content> =>
        contentBlueprint.publishSharedDraft(client, parameters, options),
    },
    contentBody: {
      convertContentBody: (parameters: ConvertContentBody, options?: RequestOptions): Promise<ContentBody> =>
        contentBody.convertContentBody(client, parameters, options),
    },
    contentLabels: {
      getContentLabels: (parameters: GetContentLabels, options?: RequestOptions): PaginatedResponse<ContentLabels> =>
        contentLabels.getContentLabels(client, parameters, options),
      addLabels: (parameters: AddLabels, options?: RequestOptions): Promise<LabelsAdd> =>
        contentLabels.addLabels(client, parameters, options),
      deleteLabelWithQueryParam: (parameters: DeleteLabelWithQueryParam, options?: RequestOptions): Promise<void> =>
        contentLabels.deleteLabelWithQueryParam(client, parameters, options),
      deleteLabel: (parameters: DeleteLabel, options?: RequestOptions): Promise<void> =>
        contentLabels.deleteLabel(client, parameters, options),
    },
    contentProperty: {
      getContentProperties: (
        parameters: GetContentProperties,
        options?: RequestOptions,
      ): PaginatedResponse<ContentProperties> => contentProperty.getContentProperties(client, parameters, options),
      createContentProperty: (
        parameters: CreateContentProperty,
        options?: RequestOptions,
      ): Promise<JsonContentProperty> => contentProperty.createContentProperty(client, parameters, options),
      getContentProperty: (parameters: GetContentProperty, options?: RequestOptions): Promise<JsonContentProperty> =>
        contentProperty.getContentProperty(client, parameters, options),
      createContentPropertyByKey: (
        parameters: CreateContentPropertyByKey,
        options?: RequestOptions,
      ): Promise<unknown> => contentProperty.createContentPropertyByKey(client, parameters, options),
      updateContentProperty: (
        parameters: UpdateContentProperty,
        options?: RequestOptions,
      ): Promise<JsonContentProperty> => contentProperty.updateContentProperty(client, parameters, options),
      deleteContentProperty: (parameters: DeleteContentProperty, options?: RequestOptions): Promise<void> =>
        contentProperty.deleteContentProperty(client, parameters, options),
    },
    contentResource: {
      getContent: (parameters?: GetContent, options?: RequestOptions): PaginatedResponse<ContentGet> =>
        contentResource.getContent(client, parameters, options),
      createContent: (parameters: CreateContent, options?: RequestOptions): Promise<Content> =>
        contentResource.createContent(client, parameters, options),
      getContentById: (parameters: GetContentById, options?: RequestOptions): Promise<Content> =>
        contentResource.getContentById(client, parameters, options),
      deleteContent: (parameters: DeleteContent, options?: RequestOptions): Promise<void> =>
        contentResource.deleteContent(client, parameters, options),
      getHistory: (parameters: GetHistory, options?: RequestOptions): Promise<History> =>
        contentResource.getHistory(client, parameters, options),
      getMacroBodyByMacroId: (parameters: GetMacroBodyByMacroId, options?: RequestOptions): Promise<MacroInstance> =>
        contentResource.getMacroBodyByMacroId(client, parameters, options),
      scanContent: (parameters?: ScanContent, options?: RequestOptions): PaginatedResponse<ScanContentModel> =>
        contentResource.scanContent(client, parameters, options),
      searchContentByCQL: (
        parameters?: SearchContentByCQL,
        options?: RequestOptions,
      ): PaginatedResponse<ContentByCQL> => contentResource.searchContentByCQL(client, parameters, options),
      updateContent: (parameters: UpdateContent, options?: RequestOptions): Promise<Content> =>
        contentResource.updateContent(client, parameters, options),
    },
    contentRestrictions: {
      getRestrictionsByOperation: (
        parameters: GetRestrictionsByOperation,
        options?: RequestOptions,
      ): Promise<MockRestrictionsResponse> =>
        contentRestrictions.getRestrictionsByOperation(client, parameters, options),
      getRestrictionsForOperation: (
        parameters: GetRestrictionsForOperation,
        options?: RequestOptions,
      ): Promise<OperationRestriction> => contentRestrictions.getRestrictionsForOperation(client, parameters, options),
      getRelevantViewRestrictions: (
        parameters: GetRelevantViewRestrictions,
        options?: RequestOptions,
      ): Promise<MockRestrictionsResponse> =>
        contentRestrictions.getRelevantViewRestrictions(client, parameters, options),
      updateRestrictions: (parameters: UpdateRestrictions, options?: RequestOptions): Promise<RestrictionsUpdate> =>
        contentRestrictions.updateRestrictions(client, parameters, options),
    },
    contentVersion: {
      deleteContentHistory: (parameters: DeleteContentHistory, options?: RequestOptions): Promise<void> =>
        contentVersion.deleteContentHistory(client, parameters, options),
    },
    contentWatchers: {
      getContentWatchers: (
        parameters: GetContentWatchers,
        options?: RequestOptions,
      ): PaginatedResponse<ContentWatchers> => contentWatchers.getContentWatchers(client, parameters, options),
    },
    contentDescendant: {
      countDescendantPages: (parameters: CountDescendantPages, options?: RequestOptions): Promise<void> =>
        contentDescendant.countDescendantPages(client, parameters, options),
      getDescendants: (parameters: GetDescendants, options?: RequestOptions): Promise<Descendants> =>
        contentDescendant.getDescendants(client, parameters, options),
      getDescendantsOfType: (
        parameters: GetDescendantsOfType,
        options?: RequestOptions,
      ): PaginatedResponse<DescendantsOfType> => contentDescendant.getDescendantsOfType(client, parameters, options),
    },
    globalColorScheme: {
      getDefaultColorScheme: (options?: RequestOptions): Promise<ColorSchemeThemeBasedModel> =>
        globalColorScheme.getDefaultColorScheme(client, options),
      getGlobalColorScheme: (options?: RequestOptions): Promise<ColorSchemeThemeBasedModel> =>
        globalColorScheme.getGlobalColorScheme(client, options),
      updateColorScheme: (
        parameters: UpdateColorScheme,
        options?: RequestOptions,
      ): Promise<ColorSchemeThemeBasedModel> => globalColorScheme.updateColorScheme(client, parameters, options),
      resetGlobalColorScheme: (options?: RequestOptions): Promise<ColorSchemeThemeBasedModel> =>
        globalColorScheme.resetGlobalColorScheme(client, options),
    },
    globalPermissions: {
      getAllGlobalPermissions: (options?: RequestOptions): Promise<GlobalPermission[]> =>
        globalPermissions.getAllGlobalPermissions(client, options),
      setPermissions: (parameters: SetPermissions, options?: RequestOptions): Promise<void> =>
        globalPermissions.setPermissions(client, parameters, options),
      getPermissionsGrantedToAnonymousUsers: (options?: RequestOptions): Promise<GlobalPermission[]> =>
        globalPermissions.getPermissionsGrantedToAnonymousUsers(client, options),
      getPermissionsGrantedToGroup: (
        parameters: GetPermissionsGrantedToGroup,
        options?: RequestOptions,
      ): Promise<GlobalPermission[]> => globalPermissions.getPermissionsGrantedToGroup(client, parameters, options),
      getPermissionsGrantedToUnlicensedUsers: (options?: RequestOptions): Promise<GlobalPermission[]> =>
        globalPermissions.getPermissionsGrantedToUnlicensedUsers(client, options),
      getPermissionsGrantedToUser: (
        parameters: GetPermissionsGrantedToUser,
        options?: RequestOptions,
      ): Promise<GlobalPermission[]> => globalPermissions.getPermissionsGrantedToUser(client, parameters, options),
      grantPermissionsToAnonymousUsers: (
        parameters: GrantPermissionsToAnonymousUsers,
        options?: RequestOptions,
      ): Promise<void> => globalPermissions.grantPermissionsToAnonymousUsers(client, parameters, options),
      grantPermissionsToGroup: (parameters: GrantPermissionsToGroup, options?: RequestOptions): Promise<void> =>
        globalPermissions.grantPermissionsToGroup(client, parameters, options),
      grantPermissionsToUnlicensedUsers: (
        parameters: GrantPermissionsToUnlicensedUsers,
        options?: RequestOptions,
      ): Promise<void> => globalPermissions.grantPermissionsToUnlicensedUsers(client, parameters, options),
      grantPermissionsToUser: (parameters: GrantPermissionsToUser, options?: RequestOptions): Promise<void> =>
        globalPermissions.grantPermissionsToUser(client, parameters, options),
      revokePermissionsFromAnonymousUsers: (
        parameters: RevokePermissionsFromAnonymousUsers,
        options?: RequestOptions,
      ): Promise<void> => globalPermissions.revokePermissionsFromAnonymousUsers(client, parameters, options),
      revokePermissionsFromGroup: (parameters: RevokePermissionsFromGroup, options?: RequestOptions): Promise<void> =>
        globalPermissions.revokePermissionsFromGroup(client, parameters, options),
      revokePermissionsFromUnlicensedUsers: (
        parameters: RevokePermissionsFromUnlicensedUsers,
        options?: RequestOptions,
      ): Promise<void> => globalPermissions.revokePermissionsFromUnlicensedUsers(client, parameters, options),
      revokePermissionsFromUser: (parameters: RevokePermissionsFromUser, options?: RequestOptions): Promise<void> =>
        globalPermissions.revokePermissionsFromUser(client, parameters, options),
    },
    webhooks: {
      findWebhooks: (parameters?: FindWebhooks, options?: RequestOptions): PaginatedResponse<FindWebhooksModel> =>
        webhooks.findWebhooks(client, parameters, options),
      createWebhook: (parameters: CreateWebhook, options?: RequestOptions): Promise<Webhook> =>
        webhooks.createWebhook(client, parameters, options),
      getWebhook: (parameters: GetWebhook, options?: RequestOptions): Promise<RestWebhook> =>
        webhooks.getWebhook(client, parameters, options),
      updateWebhook: (parameters: UpdateWebhook, options?: RequestOptions): Promise<RestWebhook> =>
        webhooks.updateWebhook(client, parameters, options),
      deleteWebhook: (parameters: DeleteWebhook, options?: RequestOptions): Promise<void> =>
        webhooks.deleteWebhook(client, parameters, options),
      getLatestInvocation: (parameters: GetLatestInvocation, options?: RequestOptions): Promise<DetailedInvocation> =>
        webhooks.getLatestInvocation(client, parameters, options),
      getStatistics: (parameters: GetStatistics, options?: RequestOptions): Promise<RestInvocationHistory> =>
        webhooks.getStatistics(client, parameters, options),
      getStatisticsSummary: (
        parameters: GetStatisticsSummary,
        options?: RequestOptions,
      ): Promise<RestInvocationHistory> => webhooks.getStatisticsSummary(client, parameters, options),
      testWebhook: (parameters: TestWebhook, options?: RequestOptions): Promise<void> =>
        webhooks.testWebhook(client, parameters, options),
    },
    group: {
      getAncestorGroups: (parameters: GetAncestorGroups, options?: RequestOptions): PaginatedResponse<AncestorGroups> =>
        group.getAncestorGroups(client, parameters, options),
      getAncestorGroupsByGroupName: (
        parameters?: GetAncestorGroupsByGroupName,
        options?: RequestOptions,
      ): PaginatedResponse<AncestorGroupsByGroupName> =>
        group.getAncestorGroupsByGroupName(client, parameters, options),
      getGroup: (parameters: GetGroup, options?: RequestOptions): Promise<Group> =>
        group.getGroup(client, parameters, options),
      getGroupByGroupName: (parameters?: GetGroupByGroupName, options?: RequestOptions): Promise<Group> =>
        group.getGroupByGroupName(client, parameters, options),
      getGroups: (parameters?: GetGroups, options?: RequestOptions): PaginatedResponse<Groups> =>
        group.getGroups(client, parameters, options),
      getMembers: (parameters: GetMembers, options?: RequestOptions): PaginatedResponse<Members> =>
        group.getMembers(client, parameters, options),
      getMembersByGroupName: (
        parameters?: GetMembersByGroupName,
        options?: RequestOptions,
      ): PaginatedResponse<MembersByGroupName> => group.getMembersByGroupName(client, parameters, options),
      getNestedGroupMembers: (
        parameters: GetNestedGroupMembers,
        options?: RequestOptions,
      ): PaginatedResponse<NestedGroupMembers> => group.getNestedGroupMembers(client, parameters, options),
      getNestedGroupMembersByGroupName: (
        parameters?: GetNestedGroupMembersByGroupName,
        options?: RequestOptions,
      ): PaginatedResponse<NestedGroupMembersByGroupName> =>
        group.getNestedGroupMembersByGroupName(client, parameters, options),
      getParentGroups: (parameters: GetParentGroups, options?: RequestOptions): PaginatedResponse<ParentGroups> =>
        group.getParentGroups(client, parameters, options),
      getParentGroupsByGroupName: (
        parameters?: GetParentGroupsByGroupName,
        options?: RequestOptions,
      ): PaginatedResponse<ParentGroupsByGroupName> => group.getParentGroupsByGroupName(client, parameters, options),
    },
    indexManagement: {
      reIndexStatus: (options?: RequestOptions): Promise<ReIndexTaskEntity> =>
        indexManagement.reIndexStatus(client, options),
      reindex: (parameters: Reindex, options?: RequestOptions): Promise<MessageResponse> =>
        indexManagement.reindex(client, parameters, options),
      resetJob: (options?: RequestOptions): Promise<void> => indexManagement.resetJob(client, options),
      unIndexAll: (options?: RequestOptions): Promise<void> => indexManagement.unIndexAll(client, options),
    },
    instanceMetrics: {
      getInstanceMetrics: (options?: RequestOptions): Promise<InstanceMetrics> =>
        instanceMetrics.getInstanceMetrics(client, options),
    },
    label: {
      getLabels: (parameters?: GetLabels, options?: RequestOptions): PaginatedResponse<LabelsGet> =>
        label.getLabels(client, parameters, options),
      getPopularLabels: (parameters?: GetPopularLabels, options?: RequestOptions): PaginatedResponse<PopularLabels> =>
        label.getPopularLabels(client, parameters, options),
      getRecentLabels: (parameters?: GetRecentLabels, options?: RequestOptions): PaginatedResponse<RecentLabels> =>
        label.getRecentLabels(client, parameters, options),
      getRelatedLabels: (parameters: GetRelatedLabels, options?: RequestOptions): PaginatedResponse<RelatedLabels> =>
        label.getRelatedLabels(client, parameters, options),
    },
    longTask: {
      getTask: (parameters: GetTask, options?: RequestOptions): Promise<LongTaskStatus> =>
        longTask.getTask(client, parameters, options),
      getTasks: (parameters?: GetTasks, options?: RequestOptions): PaginatedResponse<Tasks> =>
        longTask.getTasks(client, parameters, options),
    },
    search: {
      searchByCQL: (parameters?: SearchByCQL, options?: RequestOptions): PaginatedResponse<ByCQL> =>
        search.searchByCQL(client, parameters, options),
    },
    serverInformation: {
      getServerInformation: (options?: RequestOptions): Promise<ServerInformation> =>
        serverInformation.getServerInformation(client, options),
    },
    spaceColorScheme: {
      getColorSchemeType: (
        parameters: GetColorSchemeType,
        options?: RequestOptions,
      ): Promise<SpaceColorSchemeTypeModel> => spaceColorScheme.getColorSchemeType(client, parameters, options),
      updateColorSchemeType: (
        parameters: UpdateColorSchemeType,
        options?: RequestOptions,
      ): Promise<SpaceColorSchemeTypeModel> => spaceColorScheme.updateColorSchemeType(client, parameters, options),
      getSpaceColorScheme: (
        parameters: GetSpaceColorScheme,
        options?: RequestOptions,
      ): Promise<ColorSchemeThemeBasedModel> => spaceColorScheme.getSpaceColorScheme(client, parameters, options),
      updateSpaceColorScheme: (
        parameters: UpdateSpaceColorScheme,
        options?: RequestOptions,
      ): Promise<ColorSchemeThemeBasedModel> => spaceColorScheme.updateSpaceColorScheme(client, parameters, options),
      resetSpaceColorScheme: (
        parameters: ResetSpaceColorScheme,
        options?: RequestOptions,
      ): Promise<ColorSchemeThemeBasedModel> => spaceColorScheme.resetSpaceColorScheme(client, parameters, options),
    },
    spaceLabel: {
      getSpaceLabels: (parameters: GetSpaceLabels, options?: RequestOptions): PaginatedResponse<SpaceLabels> =>
        spaceLabel.getSpaceLabels(client, parameters, options),
      getPopularSpaceLabels: (
        parameters: GetPopularSpaceLabels,
        options?: RequestOptions,
      ): PaginatedResponse<PopularSpaceLabels> => spaceLabel.getPopularSpaceLabels(client, parameters, options),
      getRecentSpaceLabels: (
        parameters: GetRecentSpaceLabels,
        options?: RequestOptions,
      ): PaginatedResponse<RecentSpaceLabels> => spaceLabel.getRecentSpaceLabels(client, parameters, options),
      getRelatedSpaceLabels: (
        parameters: GetRelatedSpaceLabels,
        options?: RequestOptions,
      ): PaginatedResponse<RelatedSpaceLabels> => spaceLabel.getRelatedSpaceLabels(client, parameters, options),
    },
    spacePermissions: {
      getAllSpacePermissions: (
        parameters: GetAllSpacePermissions,
        options?: RequestOptions,
      ): Promise<SpacePermission[]> => spacePermissions.getAllSpacePermissions(client, parameters, options),
      setSpacePermissions: (parameters: SetSpacePermissions, options?: RequestOptions): Promise<void> =>
        spacePermissions.setSpacePermissions(client, parameters, options),
      getSpacePermissionsGrantedToAnonymousUsers: (
        parameters: GetSpacePermissionsGrantedToAnonymousUsers,
        options?: RequestOptions,
      ): Promise<SpacePermission[]> =>
        spacePermissions.getSpacePermissionsGrantedToAnonymousUsers(client, parameters, options),
      getSpacePermissionsGrantedToGroup: (
        parameters: GetSpacePermissionsGrantedToGroup,
        options?: RequestOptions,
      ): Promise<SpacePermission[]> => spacePermissions.getSpacePermissionsGrantedToGroup(client, parameters, options),
      getSpacePermissionsGrantedToUser: (
        parameters: GetSpacePermissionsGrantedToUser,
        options?: RequestOptions,
      ): Promise<SpacePermission[]> => spacePermissions.getSpacePermissionsGrantedToUser(client, parameters, options),
      grantSpacePermissionsToAnonymousUsers: (
        parameters: GrantSpacePermissionsToAnonymousUsers,
        options?: RequestOptions,
      ): Promise<void> => spacePermissions.grantSpacePermissionsToAnonymousUsers(client, parameters, options),
      grantSpacePermissionsToGroup: (
        parameters: GrantSpacePermissionsToGroup,
        options?: RequestOptions,
      ): Promise<void> => spacePermissions.grantSpacePermissionsToGroup(client, parameters, options),
      grantSpacePermissionsToUser: (parameters: GrantSpacePermissionsToUser, options?: RequestOptions): Promise<void> =>
        spacePermissions.grantSpacePermissionsToUser(client, parameters, options),
      revokePermissionsFromAnonymousUser: (
        parameters: RevokePermissionsFromAnonymousUser,
        options?: RequestOptions,
      ): Promise<void> => spacePermissions.revokePermissionsFromAnonymousUser(client, parameters, options),
      revokeSpacePermissionsFromGroup: (
        parameters: RevokeSpacePermissionsFromGroup,
        options?: RequestOptions,
      ): Promise<void> => spacePermissions.revokeSpacePermissionsFromGroup(client, parameters, options),
      revokeSpacePermissionsFromUser: (
        parameters: RevokeSpacePermissionsFromUser,
        options?: RequestOptions,
      ): Promise<void> => spacePermissions.revokeSpacePermissionsFromUser(client, parameters, options),
    },
    spaceProperty: {
      getSpaceProperties: (
        parameters: GetSpaceProperties,
        options?: RequestOptions,
      ): PaginatedResponse<SpaceProperties> => spaceProperty.getSpaceProperties(client, parameters, options),
      createSpaceProperty: (parameters: CreateSpaceProperty, options?: RequestOptions): Promise<JsonSpaceProperty> =>
        spaceProperty.createSpaceProperty(client, parameters, options),
      getSpaceProperty: (parameters: GetSpaceProperty, options?: RequestOptions): Promise<JsonSpaceProperty> =>
        spaceProperty.getSpaceProperty(client, parameters, options),
      createSpacePropertyByKey: (
        parameters: CreateSpacePropertyByKey,
        options?: RequestOptions,
      ): Promise<JsonSpaceProperty> => spaceProperty.createSpacePropertyByKey(client, parameters, options),
      updateSpaceProperty: (parameters: UpdateSpaceProperty, options?: RequestOptions): Promise<JsonSpaceProperty> =>
        spaceProperty.updateSpaceProperty(client, parameters, options),
      deleteSpaceProperty: (parameters: DeleteSpaceProperty, options?: RequestOptions): Promise<void> =>
        spaceProperty.deleteSpaceProperty(client, parameters, options),
    },
    space: {
      archiveSpace: (parameters: ArchiveSpace, options?: RequestOptions): Promise<void> =>
        space.archiveSpace(client, parameters, options),
      getSpaceContent: (parameters: GetSpaceContent, options?: RequestOptions): PaginatedResponse<SpaceContent> =>
        space.getSpaceContent(client, parameters, options),
      getSpaceTrash: (parameters: GetSpaceTrash, options?: RequestOptions): PaginatedResponse<SpaceTrash> =>
        space.getSpaceTrash(client, parameters, options),
      emptySpaceTrash: (parameters: EmptySpaceTrash, options?: RequestOptions): Promise<void> =>
        space.emptySpaceTrash(client, parameters, options),
      getSpaceContentByType: (
        parameters: GetSpaceContentByType,
        options?: RequestOptions,
      ): PaginatedResponse<SpaceContentByType> => space.getSpaceContentByType(client, parameters, options),
      createCurrentUserPersonalSpace: (
        parameters: CreateCurrentUserPersonalSpace,
        options?: RequestOptions,
      ): Promise<Space> => space.createCurrentUserPersonalSpace(client, parameters, options),
      createPrivateSpace: (parameters: CreatePrivateSpace, options?: RequestOptions): Promise<Space> =>
        space.createPrivateSpace(client, parameters, options),
      getSpaces: (parameters?: GetSpaces, options?: RequestOptions): PaginatedResponse<Spaces> =>
        space.getSpaces(client, parameters, options),
      createSpace: (parameters: CreateSpace, options?: RequestOptions): Promise<Space> =>
        space.createSpace(client, parameters, options),
      getSpace: (parameters: GetSpace, options?: RequestOptions): Promise<Space> =>
        space.getSpace(client, parameters, options),
      updateSpace: (parameters: UpdateSpace, options?: RequestOptions): Promise<Space> =>
        space.updateSpace(client, parameters, options),
      deleteSpace: (parameters: DeleteSpace, options?: RequestOptions): Promise<LongTaskSubmission> =>
        space.deleteSpace(client, parameters, options),
      restoreSpace: (parameters: RestoreSpace, options?: RequestOptions): Promise<void> =>
        space.restoreSpace(client, parameters, options),
    },
    spaceWatchers: {
      getSpaceWatchers: (parameters: GetSpaceWatchers, options?: RequestOptions): PaginatedResponse<SpaceWatchers> =>
        spaceWatchers.getSpaceWatchers(client, parameters, options),
    },
    userGroup: {
      addUserToGroup: (parameters: AddUserToGroup, options?: RequestOptions): Promise<void> =>
        userGroup.addUserToGroup(client, parameters, options),
      removeUserFromGroup: (parameters: RemoveUserFromGroup, options?: RequestOptions): Promise<void> =>
        userGroup.removeUserFromGroup(client, parameters, options),
    },
    user: {
      changeCurrentUserPassword: (parameters: ChangeCurrentUserPassword, options?: RequestOptions): Promise<void> =>
        user.changeCurrentUserPassword(client, parameters, options),
      getAnonymousUser: (parameters?: GetAnonymousUser, options?: RequestOptions): Promise<Person> =>
        user.getAnonymousUser(client, parameters, options),
      getCurrentUser: (parameters?: GetCurrentUser, options?: RequestOptions): Promise<Person> =>
        user.getCurrentUser(client, parameters, options),
      updateCurrentUser: (parameters: UpdateCurrentUser, options?: RequestOptions): Promise<void> =>
        user.updateCurrentUser(client, parameters, options),
      getUserGroups: (parameters?: GetUserGroups, options?: RequestOptions): PaginatedResponse<UserGroups> =>
        user.getUserGroups(client, parameters, options),
      getUser: (parameters?: GetUser, options?: RequestOptions): Promise<Person> =>
        user.getUser(client, parameters, options),
      getUsers: (parameters?: GetUsers, options?: RequestOptions): PaginatedResponse<Users> =>
        user.getUsers(client, parameters, options),
      updateUserSettings: (parameters: UpdateUserSettings, options?: RequestOptions): Promise<void> =>
        user.updateUserSettings(client, parameters, options),
    },
    userWatch: {
      isWatchingContent: (parameters: IsWatchingContent, options?: RequestOptions): Promise<void> =>
        userWatch.isWatchingContent(client, parameters, options),
      addContentWatcher: (parameters: AddContentWatcher, options?: RequestOptions): Promise<ContentWatch> =>
        userWatch.addContentWatcher(client, parameters, options),
      removeContentWatcher: (parameters: RemoveContentWatcher, options?: RequestOptions): Promise<void> =>
        userWatch.removeContentWatcher(client, parameters, options),
      isWatchingSpace: (parameters: IsWatchingSpace, options?: RequestOptions): Promise<void> =>
        userWatch.isWatchingSpace(client, parameters, options),
      addSpaceWatch: (parameters: AddSpaceWatch, options?: RequestOptions): Promise<SpaceWatch> =>
        userWatch.addSpaceWatch(client, parameters, options),
      removeSpaceWatch: (parameters: RemoveSpaceWatch, options?: RequestOptions): Promise<void> =>
        userWatch.removeSpaceWatch(client, parameters, options),
    },
  };
}

export type ServerClient = ReturnType<typeof createServerClient>;
