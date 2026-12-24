import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chordKm, uniformTimeMin, premTimeMin, maxDepthKm, maxSpeedKms } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.routes.map(r => ({ ...r, ch: chordKm(r.surface_km), dp: maxDepthKm(r.surface_km), v: maxSpeedKms(r.surface_km), tp: premTimeMin(r.surface_km) }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['route,surface_km,chord_km,max_depth_km,peak_kms,prem_min', ...rows.map(r => `"${r.name}",${r.surface_km},${r.ch.toFixed(1)},${r.dp.toFixed(1)},${r.v.toFixed(3)},${r.tp.toFixed(2)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Gravity Train Through the Earth', '',
  `Uniform-Earth chord transit is always **${uniformTimeMin().toFixed(2)} min**. With Earth’s dense core (PREM), an antipodal drop finishes in **${rows[5].tp.toFixed(1)} min** peaking at **${rows[5].v.toFixed(2)} km/s**.`, '',
  '## What This Calculation Cannot Say',
  '- Pure thought experiment: ignores magma heat, crushing pressure, air drag, and Coriolis deflection.', ''
].join('\n'));
console.log('Wrote gravity train results');
