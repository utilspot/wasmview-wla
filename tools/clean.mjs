#!/usr/bin/env node
// Removes build artifacts and installed dependencies from the project root.
import { rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const targets = ['build', 'dist', 'node_modules'];

for (const name of targets) {
  const path = join(root, name);
  if (!existsSync(path)) {
    console.log(`skip    ${name} (not found)`);
    continue;
  }
  await rm(path, { recursive: true, force: true });
  console.log(`removed ${name}`);
}
