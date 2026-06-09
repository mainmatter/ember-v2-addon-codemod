import { existsSync, mkdirSync } from 'node:fs';
import { stat } from 'node:fs/promises';
import { dirname } from 'node:path';

/**
 * This function returns true if the file exists, but if the file doesn't exist it
 * creates the requested folder so you can safely write the file after.
 *
 * @returns {boolean} true if the file already exists
 */
export async function existsOrEnsureFolder(destination) {
  try {
    await stat(destination);
  } catch {
    if (!existsSync(dirname(destination))) {
      mkdirSync(dirname(destination));
    }

    return false;
  }

  return true;
}
