import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const assetsDirectory = join(import.meta.dirname, '..', 'dist', 'assets');
const cssFile = readdirSync(assetsDirectory).find((file) => file.endsWith('.css'));

assert.ok(cssFile, 'Expected a generated CSS asset in apps/web/dist/assets.');

const css = readFileSync(join(assetsDirectory, cssFile), 'utf8');

for (const selector of ['.flex{', '.min-h-screen{', '.bg-indigo-600{', '.lg\\:grid-cols-2{']) {
  assert.ok(
    css.includes(selector),
    `Expected Tailwind to generate ${selector} from apps/web source classes.`,
  );
}