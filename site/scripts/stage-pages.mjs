import { cp, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

// Merge the production build into the Pages root; preserve earlier public assets.
await cp(fileURLToPath(new URL('../dist/', import.meta.url)), fileURLToPath(new URL('../../', import.meta.url)), { recursive: true });
await writeFile(new URL('../../.nojekyll', import.meta.url), '');
