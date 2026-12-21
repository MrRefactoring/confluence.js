import { chromium } from 'playwright';
import { setTimeout as wait } from 'node:timers/promises';

const host = 'http://127.0.0.1:18090';
const cookies = new Map<string, string>();
let url = new URL(host);
let page = '';
async function request(path: string, data?: Record<string, string>) {
  url = new URL(path, url);
  if (url.origin !== host) throw new Error('Unexpected setup redirect');
  const response = await fetch(url, {
    redirect: 'manual',
    headers: {
      cookie: [...cookies].map(([key, value]) => key + '=' + value).join('; '),
      'X-Atlassian-Token': 'no-check',
    },
    ...(data && { method: 'POST', body: new URLSearchParams(data) }),
  });
  for (const entry of response.headers.getSetCookie()) {
    const [key, value] = entry.split(';')[0]!.split('=');
    cookies.set(key!, value!);
  }
  page = await response.text();
  const next = response.headers.get('location');
  if (next) await request(next);
}
async function submit(path: string, data: Record<string, string>) {
  const token = page.match(/name="atl_token" value="([^"]+)"/)?.[1];
  await request(path, token ? { ...data, atl_token: token } : data);
}
for (let i = 0; i < 120; i++) {
  try {
    await request(host);
    if (page.includes('confLicenseString')) break;
  } catch {}
  await wait(3000);
}
if (!page.includes('confLicenseString')) throw new Error('License form unavailable');
const licenses = await (
  await fetch('https://developer.atlassian.com/platform/marketplace/timebomb-licenses-for-testing-server-apps/')
).text();
const license = licenses
  .split('10 user Confluence Data Center license, expires in 3 hours')[1]
  ?.split('```')[1]
  ?.replace(/^ bash/, '')
  .replaceAll('\\n', '')
  .trim();
if (!license?.startsWith('AAA')) throw new Error('Test license unavailable');
await submit('dosetuplicense.action', { confLicenseString: license, setupTypeCustom: 'Next' });
await submit('setupcluster.action', { newCluster: 'skipCluster' });
await submit('setupdata.action', { contentChoice: 'blank', dbchoiceSelect: 'Empty Site' });
await submit('setupusermanagementchoice.action', {
  userManagementChoice: 'internal',
  internal: 'Manage users and groups within Confluence',
});
const password = process.env.CONFLUENCE_DC_PASSWORD;
if (!password) throw new Error('Missing CONFLUENCE_DC_PASSWORD');
await submit('setupadministrator.action', {
  username: 'sdkadmin',
  fullName: 'SDK Administrator',
  email: 'sdk@example.com',
  password,
  confirm: password,
  'setup-next-button': 'Next',
});
if (!url.pathname.endsWith('/finishsetup.action')) throw new Error('Setup stopped at ' + url.pathname);
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ baseURL: host });
  await page.goto('/login.action');
  await page.locator('input[name=username],input[name=os_username]').fill('sdkadmin');
  await page.locator('input[type=password]').fill(password);
  await page.locator('input[type=password]').press('Enter');
  await page.waitForURL(u => !u.pathname.includes('login'), { timeout: 30000 });
  const result = await page.request.post('/rest/pat/latest/tokens', {
    headers: { Origin: host, Referer: host + '/' },
    data: { name: 'SDK integration tests', expirationDuration: 1 },
  });
  if (!result.ok()) throw new Error('Test token creation failed: ' + result.status());
  const { rawToken } = await result.json();
  if (!rawToken) throw new Error('Missing test token');
  process.env.CONFLUENCE_DC_TOKEN = rawToken;
} finally {
  await browser.close();
}
const { runDc } = await import('./testDc.js');
await runDc(host);
