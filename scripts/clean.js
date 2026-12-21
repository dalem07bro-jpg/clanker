// Entfernt die alte Build-Ausgabe im Repo-Wurzelverzeichnis.
import { rmSync } from 'node:fs';
for (const p of ['assets', 'img']) rmSync(new URL(`../${p}`, import.meta.url), { recursive: true, force: true });
