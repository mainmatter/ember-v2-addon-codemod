import { rmdir } from 'node:fs/promises';

export default async function removeAppFiles() {
  // TODO check each file in here to make sure it's only a re-export before removing it
  await rmdir('app', { recursive: true });
}
