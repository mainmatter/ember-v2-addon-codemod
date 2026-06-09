import { readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { removeTypes } from 'babel-remove-types';
import ejs from 'ejs';
import { existsOrEnsureFolder } from '../utils/exists-or-ensure-folder.js';

const require = createRequire(import.meta.url);

const blueprintPath = dirname(require.resolve('@ember/addon-blueprint'));

const files = [
  ['vite.config.mjs', 'files/vite.config.mjs'],
  ['.env.development', 'files/.env.development'],
];

const ejsFiles = [['babel.config.cjs', 'files/babel.config.cjs']];

const jsFiles = [
  // TODO we probably need an environment config in the upstream blueprint
  // ['app/config/environment.js', 'files/app/config/environment.ts'],
];

const tsFiles = [
  // TODO we probably need an environment config in the upstream blueprint
  // ['app/config/environment.ts', 'files/app/config/environment.ts'],
];

async function writeIfMissing([destination, source], options = { ts: false }) {
  if (!(await existsOrEnsureFolder(destination))) {
    let sourceContents = await readFile(join(blueprintPath, source), 'utf8');
    if (!options.ts && source.endsWith('.ts')) {
      sourceContents = await removeTypes(sourceContents);
    }
    return writeFile(destination, sourceContents);
  }

  console.warn(`Skipping file '${destination}' since it already exists.`);
}

async function writeEjsIfMissing(
  [destination, source],
  options = { ts: false },
) {
  if (!(await existsOrEnsureFolder(destination))) {
    let sourceContents = await readFile(join(blueprintPath, source), 'utf8');

    sourceContents = await ejs.render(sourceContents, {
      typescript: options.ts,
    });

    return writeFile(destination, sourceContents);
  }

  console.warn(`Skipping file '${destination}' since it already exists.`);
}

export default async function addMissingFiles(options = { ts: false }) {
  const filesToAdd = [...files];

  if (options.ts) {
    filesToAdd.push(...tsFiles);
  } else {
    filesToAdd.push(...jsFiles);
  }

  for (let file of filesToAdd) {
    await writeIfMissing(file, options);
  }

  for (let file of ejsFiles) {
    await writeEjsIfMissing(file, options);
  }
}
