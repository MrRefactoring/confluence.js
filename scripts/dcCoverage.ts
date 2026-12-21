import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const specs = process.argv[2];
if (!specs) throw new Error('Pass the apis-code-gen packages/confluence/resources/server directory');
const legacy = JSON.parse(readFileSync(join(specs, '9.2.4.json'), 'utf8')).paths;
const current = JSON.parse(readFileSync(join(specs, '10.2.23.json'), 'utf8')).paths;
const tests = readFileSync('scripts/testDc.ts', 'utf8');
const rows: string[] = [];
for (const file of readdirSync('src/server/api').sort()) {
  const source = readFileSync(join('src/server/api', file), 'utf8');
  for (const [, method, rawUrl, verb] of source.matchAll(
    /export (?:async )?function (\w+)\([\s\S]*?url: ['`]([^'`]+)['`],\s+method: '(\w+)'/g,
  )) {
    const path = rawUrl.replace(/\$\{(?:encodeURIComponent\()?parameters\.(\w+)\)?\}/g, '{$1}');
    const normalize = (key: string) => key.replace(/\{[^}]+\}/g, '{}');
    const key = Object.keys(current).find(k => normalize(k) === normalize(path) && current[k][verb.toLowerCase()]);
    if (!key) throw new Error(path);
    const operation = file.slice(0, -3) + '.' + method;
    const versions = legacy[key]?.[verb.toLowerCase()] ? '9.2 / 10.2' : '10.2';
    const reason = tests.includes('client.' + operation + '(')
      ? 'live'
      : verb !== 'GET'
        ? 'mutation'
        : path.includes('{')
          ? 'fixture'
          : 'outside suite';
    rows.push('| `' + operation + '` | ' + versions + ' | ' + reason + ' |');
  }
}
if (rows.length !== 181) throw new Error('Unexpected DC method count: ' + rows.length);
for (const ru of [false, true]) {
  const intro = ru
    ? '# Покрытие Data Center\n\nВерсии по спецификациям 9.2.4 и 10.2.23. Метка live означает вызов в тестовом инстансе. Остальные операции не проверены на сервере. Метка mutation означает изменение данных вне сценария, fixture требует дополнительных данных, outside suite обозначает остальные пропуски.\n\n| Метод | Версии | Проверка |'
    : '# Data Center coverage\n\nVersions refer to the 9.2.4 and 10.2.23 specifications. Only live methods run on the test instance. Other operations change state outside the scenario (mutation), need additional input (fixture), or fall outside the suite.\n\n| Method | Versions | Test |';
  writeFileSync(
    'docs/' + (ru ? 'ru/' : '') + 'guide/dc-coverage.md',
    [intro, '| --- | --- | --- |', ...rows, ''].join('\n'),
  );
}
