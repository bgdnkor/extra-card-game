import { cp, mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DOSSIER_MAX_BYTES, DOSSIER_MAX_IMAGES, DossierError, GAME_PATH_MAX_BYTES, INDEX_HTML_MAX_BYTES, type DossierCaps } from './vendor/makefun-game.ts';

const GATE_CAPS: DossierCaps = { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, game_max_files: 993, game_max_bytes: 50331648, game_path_max_bytes: 1000 };
void DOSSIER_MAX_BYTES; void DOSSIER_MAX_IMAGES; void GAME_PATH_MAX_BYTES; void INDEX_HTML_MAX_BYTES;
const root = dirname(fileURLToPath(import.meta.url));
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
try {
  await mkdir(outputDir, { recursive: true });
  await cp(resolve(root, 'game'), resolve(outputDir, 'game'), { recursive: true, force: true });
  await cp(resolve(root, 'screenshots'), resolve(outputDir, 'screenshots'), { recursive: true, force: true });
  const dossier = await buildDossier(outputDir, GATE_CAPS);
  await writeFile(resolve(outputDir, 'dossier.json'), dossier);
  console.log(`Dossier built at ${outputDir}/dossier.json`);
} catch (error) {
  if (error instanceof DossierError) console.error(`Submission refused: ${error.message}`);
  else console.error(error);
  process.exitCode = 1;
}
