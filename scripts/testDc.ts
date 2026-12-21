import assert from 'node:assert/strict';
import { createServerClient, cql } from '../src/index.js';
import { getCollectedSchemaDrift } from '../src/core/schemaAudit.js';

export async function runDc(host: string) {
  const token = process.env.CONFLUENCE_DC_TOKEN;
  if (!token || host !== 'http://127.0.0.1:18090') throw new Error('Expected the disposable DC fixture');
  const client = createServerClient({ host, auth: { type: 'bearer', token } });
  const version = (await client.serverInformation.getServerInformation()).version;
  assert.equal(version, process.env.CONFLUENCE_VERSION ?? '10.2.23');
  const spaceKey = 'SDK' + Date.now();
  const space = await client.space.createSpace({ key: spaceKey, name: spaceKey });
  assert.equal(space.key, spaceKey);
  const title = 'Test page';
  const page = await client.contentResource.createContent({
    body: {
      type: 'page',
      title,
      space: { key: spaceKey },
      body: { storage: { value: '<p>Test</p>', representation: 'storage' } },
    },
  });
  assert.ok(page.id);
  const id = page.id;
  const groupName = spaceKey.toLowerCase();
  await client.adminUser.createUser({
    userName: groupName,
    fullName: 'Fixture User',
    email: groupName + '@example.com',
    password: crypto.randomUUID(),
    notifyViaEmail: false,
  });
  if (version.startsWith('10.')) await client.adminSpace.createPersonalSpace({ username: groupName, isPrivate: true });
  await client.adminGroup.createGroup({ name: groupName, type: 'group' });
  await client.userGroup.addUserToGroup({ groupName, username: 'sdkadmin' });
  await client.userWatch.addSpaceWatch({ spaceKey });
  if (version.startsWith('10.')) await client.category.addCategory({ spaceKey, labelName: 'testing' });
  const checks = {
    group: () => client.group.getGroup({ groupName }),
    members: () => client.group.getMembers({ groupName }),
    space: () => client.space.getSpace({ spaceKey }),
    spaces: () => client.space.getSpaces(),
    content: () => client.contentResource.getContent({ spaceKey }),
    byId: () => client.contentResource.getContentById({ id }),
    users: () => client.user.getUsers(),
    current: () => client.user.getCurrentUser(),
    user: () => client.user.getUser({ username: 'sdkadmin' }),
    groups: () => client.group.getGroups(),
    search: () => client.search.searchByCQL({ cql: { type: 'page' } }),
    cql: () => client.contentResource.searchContentByCQL({ cql: cql.field('space').eq(spaceKey) }),
    tasks: () => client.longTask.getTasks(),

    recent: () => client.label.getRecentLabels(),
    webhooks: () => client.webhooks.findWebhooks(),
    access: () => client.accessMode.getAccessModeStatus(),
    attachments: () => client.attachments.getAttachments({ id }),
    children: () => client.childContent.getContentChildren({ id }),
    properties: () => client.contentProperty.getContentProperties({ id }),
    watchers: () => client.contentWatchers.getContentWatchers({ contentId: id }),
    spaceLabels: () => client.spaceLabel.getSpaceLabels({ spaceKey }),
    spaceProperties: () => client.spaceProperty.getSpaceProperties({ spaceKey }),
    spaceWatchers: () => client.spaceWatchers.getSpaceWatchers({ spaceKey }),
    contentLabels: () => client.contentLabels.getContentLabels({ id }),
    userGroups: () => client.user.getUserGroups({ username: 'sdkadmin' }),
    color: () => client.globalColorScheme.getGlobalColorScheme(),
    spaceColor: () => client.spaceColorScheme.getSpaceColorScheme({ spaceKey }),
    restrictions: () => client.contentRestrictions.getRestrictionsByOperation({ id }),
    descendants: () => client.contentDescendant.getDescendants({ id }),
    convert: () =>
      client.contentBody.convertContentBody({ to: 'view', value: '<p>Text</p>', representation: 'storage' }),
    metrics: () => client.instanceMetrics.getInstanceMetrics(),
    ...(version.startsWith('10.')
      ? {
          labels: () => client.label.getLabels(),
          popular: () => client.label.getPopularLabels(),
          globalPermissions: () => client.globalPermissions.getAllGlobalPermissions(),
          active: () => client.adminUsers.getActiveUsers(),
          limits: () => client.bulkPageOperations.getDeleteLimits(),
          index: () => client.indexManagement.reIndexStatus(),
          cluster: () => client.clusterInformation.getClusterNodeStatuses(),
        }
      : {}),
    permissions: () => client.spacePermissions.getAllSpacePermissions({ spaceKey }),
    history: () => client.contentResource.getHistory({ id }),
    jobs: () => client.backupAndRestore.findJobs(),
  };
  const failed: string[] = [];
  for (const [name, check] of Object.entries(checks)) {
    try {
      assert.ok(await check());
    } catch (e) {
      console.error(name, (e as Error).message.slice(0, 125));
      failed.push(name);
    }
  }
  console.log(version, Object.keys(checks).length - failed.length, 'read checks passed');
  for (const entry of getCollectedSchemaDrift())
    console.log(entry.endpoint, entry.path, entry.kind === 'keys' ? entry.keys.join(',') : 'enum');
  assert.deepEqual(failed, []);
  assert.equal(getCollectedSchemaDrift().length, 0, 'Undocumented response fields');
}
