# Покрытие Data Center

Версии по спецификациям 9.2.4 и 10.2.23. Метка live означает вызов в тестовом инстансе. Остальные операции не проверены на сервере. Метка mutation означает изменение данных вне сценария, fixture требует дополнительных данных, outside suite обозначает остальные пропуски.

| Метод | Версии | Проверка |
| --- | --- | --- |
| `accessMode.getAccessModeStatus` | 9.2 / 10.2 | live |
| `adminGroup.createGroup` | 9.2 / 10.2 | live |
| `adminGroup.deleteGroup` | 9.2 / 10.2 | mutation |
| `adminSpace.createPersonalSpace` | 10.2 | live |
| `adminUser.changePassword` | 9.2 / 10.2 | mutation |
| `adminUser.createUser` | 9.2 / 10.2 | live |
| `adminUser.updateUser` | 10.2 | mutation |
| `adminUser.deleteUser` | 9.2 / 10.2 | mutation |
| `adminUser.disableUser` | 9.2 / 10.2 | mutation |
| `adminUser.enableUser` | 9.2 / 10.2 | mutation |
| `adminUsers.getActiveUsers` | 10.2 | live |
| `attachments.getAttachments` | 9.2 / 10.2 | live |
| `attachments.createAttachments` | 9.2 / 10.2 | mutation |
| `attachments.getAttachmentExtractedText` | 10.2 | fixture |
| `attachments.moveAttachment` | 9.2 / 10.2 | mutation |
| `attachments.updateAttachment` | 9.2 / 10.2 | mutation |
| `attachments.removeAttachment` | 9.2 / 10.2 | mutation |
| `attachments.removeAttachmentVersion` | 9.2 / 10.2 | mutation |
| `attachments.updateAttachmentData` | 9.2 / 10.2 | mutation |
| `backupAndRestore.cancelAllQueuedJobs` | 9.2 / 10.2 | mutation |
| `backupAndRestore.cancelJob` | 9.2 / 10.2 | mutation |
| `backupAndRestore.createSiteBackupJob` | 9.2 / 10.2 | mutation |
| `backupAndRestore.createSiteRestoreJob` | 9.2 / 10.2 | mutation |
| `backupAndRestore.createSiteRestoreJobForUploadedBackupFile` | 9.2 / 10.2 | mutation |
| `backupAndRestore.createSpaceBackupJob` | 9.2 / 10.2 | mutation |
| `backupAndRestore.createSpaceRestoreJob` | 9.2 / 10.2 | mutation |
| `backupAndRestore.createSpaceRestoreJobForUploadedBackupFile` | 9.2 / 10.2 | mutation |
| `backupAndRestore.downloadBackupFile` | 9.2 / 10.2 | fixture |
| `backupAndRestore.findJobs` | 9.2 / 10.2 | live |
| `backupAndRestore.getFiles` | 9.2 / 10.2 | outside suite |
| `backupAndRestore.getJob` | 9.2 / 10.2 | fixture |
| `bulkPageOperations.bulkDeletePages` | 10.2 | mutation |
| `bulkPageOperations.getChildren` | 10.2 | fixture |
| `bulkPageOperations.getDeletableDescendantCounts` | 10.2 | mutation |
| `bulkPageOperations.getDeleteLimits` | 10.2 | live |
| `bulkPageOperations.getRootPages` | 10.2 | fixture |
| `bulkPageOperations.previewBulkDelete` | 10.2 | mutation |
| `category.addCategory` | 10.2 | live |
| `category.removeCategory` | 9.2 / 10.2 | mutation |
| `childContent.getContentChildren` | 9.2 / 10.2 | live |
| `childContent.getChildrenOfType` | 9.2 / 10.2 | fixture |
| `childContent.getContentComments` | 9.2 / 10.2 | fixture |
| `clusterInformation.getClusterNodeStatuses` | 10.2 | live |
| `contentBlueprint.publishLegacyDraft` | 9.2 / 10.2 | mutation |
| `contentBlueprint.publishSharedDraft` | 9.2 / 10.2 | mutation |
| `contentBody.convertContentBody` | 9.2 / 10.2 | live |
| `contentDescendant.countDescendantPages` | 10.2 | fixture |
| `contentDescendant.getDescendants` | 9.2 / 10.2 | live |
| `contentDescendant.getDescendantsOfType` | 9.2 / 10.2 | fixture |
| `contentLabels.getContentLabels` | 9.2 / 10.2 | live |
| `contentLabels.addLabels` | 9.2 / 10.2 | mutation |
| `contentLabels.deleteLabelWithQueryParam` | 9.2 / 10.2 | mutation |
| `contentLabels.deleteLabel` | 9.2 / 10.2 | mutation |
| `contentProperty.getContentProperties` | 9.2 / 10.2 | live |
| `contentProperty.createContentProperty` | 9.2 / 10.2 | mutation |
| `contentProperty.getContentProperty` | 9.2 / 10.2 | fixture |
| `contentProperty.createContentPropertyByKey` | 9.2 / 10.2 | mutation |
| `contentProperty.updateContentProperty` | 9.2 / 10.2 | mutation |
| `contentProperty.deleteContentProperty` | 9.2 / 10.2 | mutation |
| `contentResource.getContent` | 9.2 / 10.2 | live |
| `contentResource.createContent` | 9.2 / 10.2 | live |
| `contentResource.getContentById` | 9.2 / 10.2 | live |
| `contentResource.deleteContent` | 9.2 / 10.2 | mutation |
| `contentResource.getHistory` | 9.2 / 10.2 | live |
| `contentResource.getMacroBodyByMacroId` | 9.2 / 10.2 | fixture |
| `contentResource.scanContent` | 9.2 / 10.2 | outside suite |
| `contentResource.searchContentByCQL` | 9.2 / 10.2 | live |
| `contentResource.updateContent` | 9.2 / 10.2 | mutation |
| `contentRestrictions.getRestrictionsByOperation` | 9.2 / 10.2 | live |
| `contentRestrictions.getRestrictionsForOperation` | 9.2 / 10.2 | fixture |
| `contentRestrictions.getRelevantViewRestrictions` | 10.2 | fixture |
| `contentRestrictions.updateRestrictions` | 9.2 / 10.2 | mutation |
| `contentVersion.deleteContentHistory` | 9.2 / 10.2 | mutation |
| `contentWatchers.getContentWatchers` | 9.2 / 10.2 | live |
| `globalColorScheme.getDefaultColorScheme` | 9.2 / 10.2 | outside suite |
| `globalColorScheme.getGlobalColorScheme` | 9.2 / 10.2 | live |
| `globalColorScheme.updateColorScheme` | 9.2 / 10.2 | mutation |
| `globalColorScheme.resetGlobalColorScheme` | 9.2 / 10.2 | mutation |
| `globalPermissions.getAllGlobalPermissions` | 10.2 | live |
| `globalPermissions.setPermissions` | 10.2 | mutation |
| `globalPermissions.getPermissionsGrantedToAnonymousUsers` | 10.2 | outside suite |
| `globalPermissions.getPermissionsGrantedToGroup` | 10.2 | fixture |
| `globalPermissions.getPermissionsGrantedToUnlicensedUsers` | 10.2 | outside suite |
| `globalPermissions.getPermissionsGrantedToUser` | 10.2 | fixture |
| `globalPermissions.grantPermissionsToAnonymousUsers` | 10.2 | mutation |
| `globalPermissions.grantPermissionsToGroup` | 10.2 | mutation |
| `globalPermissions.grantPermissionsToUnlicensedUsers` | 10.2 | mutation |
| `globalPermissions.grantPermissionsToUser` | 10.2 | mutation |
| `globalPermissions.revokePermissionsFromAnonymousUsers` | 10.2 | mutation |
| `globalPermissions.revokePermissionsFromGroup` | 10.2 | mutation |
| `globalPermissions.revokePermissionsFromUnlicensedUsers` | 10.2 | mutation |
| `globalPermissions.revokePermissionsFromUser` | 10.2 | mutation |
| `group.getAncestorGroups` | 10.2 | fixture |
| `group.getAncestorGroupsByGroupName` | 10.2 | outside suite |
| `group.getGroup` | 9.2 / 10.2 | live |
| `group.getGroupByGroupName` | 10.2 | outside suite |
| `group.getGroups` | 9.2 / 10.2 | live |
| `group.getMembers` | 9.2 / 10.2 | live |
| `group.getMembersByGroupName` | 10.2 | outside suite |
| `group.getNestedGroupMembers` | 10.2 | fixture |
| `group.getNestedGroupMembersByGroupName` | 10.2 | outside suite |
| `group.getParentGroups` | 10.2 | fixture |
| `group.getParentGroupsByGroupName` | 10.2 | outside suite |
| `indexManagement.reIndexStatus` | 10.2 | live |
| `indexManagement.reindex` | 10.2 | mutation |
| `indexManagement.resetJob` | 10.2 | mutation |
| `indexManagement.unIndexAll` | 10.2 | mutation |
| `instanceMetrics.getInstanceMetrics` | 9.2 / 10.2 | live |
| `label.getLabels` | 10.2 | live |
| `label.getPopularLabels` | 10.2 | live |
| `label.getRecentLabels` | 9.2 / 10.2 | live |
| `label.getRelatedLabels` | 9.2 / 10.2 | fixture |
| `longTask.getTask` | 9.2 / 10.2 | fixture |
| `longTask.getTasks` | 9.2 / 10.2 | live |
| `search.searchByCQL` | 9.2 / 10.2 | live |
| `serverInformation.getServerInformation` | 9.2 / 10.2 | live |
| `space.archiveSpace` | 9.2 / 10.2 | mutation |
| `space.getSpaceContent` | 9.2 / 10.2 | fixture |
| `space.getSpaceTrash` | 10.2 | fixture |
| `space.emptySpaceTrash` | 10.2 | mutation |
| `space.getSpaceContentByType` | 9.2 / 10.2 | fixture |
| `space.createCurrentUserPersonalSpace` | 10.2 | mutation |
| `space.createPrivateSpace` | 9.2 / 10.2 | mutation |
| `space.getSpaces` | 9.2 / 10.2 | live |
| `space.createSpace` | 9.2 / 10.2 | live |
| `space.getSpace` | 9.2 / 10.2 | live |
| `space.updateSpace` | 9.2 / 10.2 | mutation |
| `space.deleteSpace` | 9.2 / 10.2 | mutation |
| `space.restoreSpace` | 9.2 / 10.2 | mutation |
| `spaceColorScheme.getColorSchemeType` | 9.2 / 10.2 | fixture |
| `spaceColorScheme.updateColorSchemeType` | 9.2 / 10.2 | mutation |
| `spaceColorScheme.getSpaceColorScheme` | 9.2 / 10.2 | live |
| `spaceColorScheme.updateSpaceColorScheme` | 9.2 / 10.2 | mutation |
| `spaceColorScheme.resetSpaceColorScheme` | 9.2 / 10.2 | mutation |
| `spaceLabel.getSpaceLabels` | 9.2 / 10.2 | live |
| `spaceLabel.getPopularSpaceLabels` | 9.2 / 10.2 | fixture |
| `spaceLabel.getRecentSpaceLabels` | 9.2 / 10.2 | fixture |
| `spaceLabel.getRelatedSpaceLabels` | 9.2 / 10.2 | fixture |
| `spacePermissions.getAllSpacePermissions` | 9.2 / 10.2 | live |
| `spacePermissions.setSpacePermissions` | 9.2 / 10.2 | mutation |
| `spacePermissions.getSpacePermissionsGrantedToAnonymousUsers` | 9.2 / 10.2 | fixture |
| `spacePermissions.getSpacePermissionsGrantedToGroup` | 9.2 / 10.2 | fixture |
| `spacePermissions.getSpacePermissionsGrantedToUser` | 9.2 / 10.2 | fixture |
| `spacePermissions.grantSpacePermissionsToAnonymousUsers` | 9.2 / 10.2 | mutation |
| `spacePermissions.grantSpacePermissionsToGroup` | 9.2 / 10.2 | mutation |
| `spacePermissions.grantSpacePermissionsToUser` | 9.2 / 10.2 | mutation |
| `spacePermissions.revokePermissionsFromAnonymousUser` | 9.2 / 10.2 | mutation |
| `spacePermissions.revokeSpacePermissionsFromGroup` | 9.2 / 10.2 | mutation |
| `spacePermissions.revokeSpacePermissionsFromUser` | 9.2 / 10.2 | mutation |
| `spaceProperty.getSpaceProperties` | 9.2 / 10.2 | live |
| `spaceProperty.createSpaceProperty` | 9.2 / 10.2 | mutation |
| `spaceProperty.getSpaceProperty` | 9.2 / 10.2 | fixture |
| `spaceProperty.createSpacePropertyByKey` | 9.2 / 10.2 | mutation |
| `spaceProperty.updateSpaceProperty` | 9.2 / 10.2 | mutation |
| `spaceProperty.deleteSpaceProperty` | 9.2 / 10.2 | mutation |
| `spaceWatchers.getSpaceWatchers` | 9.2 / 10.2 | live |
| `user.changeCurrentUserPassword` | 9.2 / 10.2 | mutation |
| `user.getAnonymousUser` | 9.2 / 10.2 | outside suite |
| `user.getCurrentUser` | 9.2 / 10.2 | live |
| `user.updateCurrentUser` | 10.2 | mutation |
| `user.getUserGroups` | 9.2 / 10.2 | live |
| `user.getUser` | 9.2 / 10.2 | live |
| `user.getUsers` | 9.2 / 10.2 | live |
| `user.updateUserSettings` | 10.2 | mutation |
| `userGroup.addUserToGroup` | 9.2 / 10.2 | live |
| `userGroup.removeUserFromGroup` | 9.2 / 10.2 | mutation |
| `userWatch.isWatchingContent` | 9.2 / 10.2 | fixture |
| `userWatch.addContentWatcher` | 9.2 / 10.2 | mutation |
| `userWatch.removeContentWatcher` | 9.2 / 10.2 | mutation |
| `userWatch.isWatchingSpace` | 9.2 / 10.2 | fixture |
| `userWatch.addSpaceWatch` | 9.2 / 10.2 | live |
| `userWatch.removeSpaceWatch` | 9.2 / 10.2 | mutation |
| `webhooks.findWebhooks` | 9.2 / 10.2 | live |
| `webhooks.createWebhook` | 9.2 / 10.2 | mutation |
| `webhooks.getWebhook` | 9.2 / 10.2 | fixture |
| `webhooks.updateWebhook` | 9.2 / 10.2 | mutation |
| `webhooks.deleteWebhook` | 9.2 / 10.2 | mutation |
| `webhooks.getLatestInvocation` | 9.2 / 10.2 | fixture |
| `webhooks.getStatistics` | 9.2 / 10.2 | fixture |
| `webhooks.getStatisticsSummary` | 9.2 / 10.2 | fixture |
| `webhooks.testWebhook` | 9.2 / 10.2 | mutation |
