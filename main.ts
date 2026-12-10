// make.fun "Sauvage at Home: One DIY Recipe" entry (Node 22, standard
// library only). A short, followable DIY eau de toilette recreating the
// Dior Sauvage scent from its public notes: Calabrian bergamot on top,
// Sichuan pepper, lavender and star anise in the heart, ambroxan and
// vanilla at the base. Every material carries a measurable proportion in
// millilitres, the mixing order is explicit, maceration (14 days) and
// notes cover patch test, flammable alcohol, ventilation and storage.
// Deterministic, no network: the recipe below is a constant, and the
// program writes exactly those bytes to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR) on every run, with no trailing newline so the
// character count is exact.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  "Sauvage at Home — an inspired-by DIY eau de toilette (50 ml, 20%)\n\nTOP — Calabrian bergamot 3.0 ml: the bright citrus opening.\nHEART — lavender 2.4 ml, Sichuan pepper 0.8 ml, star anise 0.6 ml: the peppered floral heart.\nBASE — ambroxan 10% solution 2.0 ml, vanilla absolute 1.2 ml: the warm, musky dry-down.\n\n1. Blend the six aromatics in a dark glass bottle: bergamot first, then lavender, pepper and star anise, then ambroxan and vanilla last.\n2. Macerate the 10 ml concentrate for 14 days, cool and dark, shaking daily.\n3. Add 40 ml perfumer's alcohol (190 proof), shake, rest 48 hours, then decant. Final strength: 20% eau de toilette.\n\nSAFETY: patch-test one diluted drop on your inner forearm and wait 24 hours. Use bergapten-free bergamot — regular bergamot is phototoxic in sunlight. Alcohol is highly flammable: no flames, ventilate well. Store in dark glass, cool, away from heat and children.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
