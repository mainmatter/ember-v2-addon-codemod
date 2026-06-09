import { rename } from 'node:fs/promises';
import { existsOrEnsureFolder } from '../utils/exists-or-ensure-folder.js';

const files = [
  ['tests/dummy/app/index.html', 'index.html'],
  ['tests/dummy/app', 'demo-app'],
  ['addon', 'src'],
];

export default async function moveFiles() {
  for (let [source, destination] of files) {
    if (await existsOrEnsureFolder(destination)) {
      console.warn(`Skiping file '${destination}' since it already exists.`);
      continue;
    }

    await rename(source, destination);
  }
}
