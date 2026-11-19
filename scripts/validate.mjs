import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (path) => readFileSync(join(root, path));
const json = (path) => JSON.parse(read(path));
const manifest = json('package.json');
const lock = json('package-lock.json');
const legacy = json('vs-code-all-settings.json');
const originalRules = legacy['editor.tokenColorCustomizations']['[Just Black]'].textMateRules;
const colorPattern = /^#(?:[a-f\d]{6}|[a-f\d]{8})$/i;
const scopePattern = /^[\w-]+(?:\.[\w-]+)*(?: [\w-]+(?:\.[\w-]+)*)*$/;

assert.match(manifest.name, /^[a-z0-9][a-z0-9-]*$/);
assert.match(manifest.publisher, /^[a-zA-Z0-9][a-zA-Z0-9-]*$/);
assert.match(manifest.version, /^\d+\.\d+\.\d+$/);
assert.match(manifest.engines.vscode, /^\^1\.\d+\.\d+$/);
assert.equal(manifest.license, 'MIT');
assert.ok(manifest.categories.includes('Themes'));
for (const field of ['main', 'browser', 'activationEvents', 'extensionDependencies', 'dependencies']) {
  assert.equal(manifest[field], undefined, `Unexpected runtime field ${field}`);
}
assert.equal(lock.version, manifest.version, 'Run npm install after changing the version');

const [entry] = manifest.contributes.themes;
assert.equal(manifest.contributes.themes.length, 1);
assert.equal(entry.uiTheme, 'vs-dark');
const theme = json(entry.path);
assert.equal(theme.type, 'dark');
assert.equal(theme.name, entry.label);
assert.equal(entry.label, manifest.displayName);
assert.equal(theme.semanticHighlighting, true);
assert.equal(theme.include, undefined, 'The theme must be standalone');
assert.equal(theme.colors['editor.background'], '#000000');
assert.equal(theme.colors['activityBar.foreground'], '#a461fc');

for (const [key, color] of Object.entries(theme.colors)) {
  assert.match(color, colorPattern, key);
}

const seenScopes = new Set();
for (const { scope, settings } of theme.tokenColors) {
  const scopes = Array.isArray(scope) ? scope : [scope];
  assert.ok(scopes.length);
  for (const selector of scopes) {
    assert.match(selector, scopePattern, `Invalid TextMate selector: ${selector}`);
    assert.ok(!seenScopes.has(selector), `Duplicate TextMate scope: ${selector}`);
    seenScopes.add(selector);
  }
  if ('foreground' in settings) assert.match(settings.foreground, colorPattern);
  if ('fontStyle' in settings) {
    assert.match(settings.fontStyle, /^(?:(?:italic|bold|underline|strikethrough)(?: |$))*$/);
  }
  assert.ok(settings.foreground || 'fontStyle' in settings);
}
assert.deepEqual(theme.tokenColors.slice(-originalRules.length), originalRules,
  'Preserve the original custom rules and their order');

assert.ok(Object.keys(theme.semanticTokenColors).length);
for (const [selector, style] of Object.entries(theme.semanticTokenColors)) {
  assert.match(selector, /^(?:function|method|class|interface|type|typeParameter|property|parameter)(?:\.defaultLibrary)?:(?:javascript|typescript|javascriptreact|typescriptreact)$/);
  if (typeof style === 'string') {
    assert.match(style, colorPattern, selector);
    continue;
  }
  assert.match(style.foreground, colorPattern, selector);
  for (const [key, value] of Object.entries(style)) {
    if (key === 'foreground') continue;
    assert.ok(['bold', 'italic', 'underline', 'strikethrough'].includes(key));
    assert.equal(typeof value, 'boolean');
  }
}

assert.equal(manifest.icon, 'assets/icon.png');
const icon = read(manifest.icon);
assert.equal(icon.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
assert.equal(icon.toString('ascii', 12, 16), 'IHDR');
assert.equal(icon.readUInt32BE(16), 512);
assert.equal(icon.readUInt32BE(20), 512);
assert.ok(existsSync(join(root, 'assets/icon.svg')));
assert.ok(existsSync(join(root, 'LICENSE')));

for (const [, imagePath] of read('README.md').toString().matchAll(/!\[[^\]]*\]\((assets\/[^)]+)\)/g)) {
  assert.ok(existsSync(join(root, imagePath)), `Missing README image: ${imagePath}`);
}

console.log(`Validated ${originalRules.length} original rules, ${theme.tokenColors.length} total TextMate rules, ${Object.keys(theme.colors).length} workbench colors, semantic selectors, and assets.`);
