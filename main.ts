import { mkdirSync, writeFileSync } from "node:fs";

const entry = `LOCK+STYLE verbatim; edit only {slots}.
LOCK Mara Venn 34: long oval face, high cheekbones, narrow jaw/chin; almond hazel eyes 1 eye-width apart, low straight brows; straight narrow nose, upturned tip; thin upper/full lower lip, left dimple; warm olive porous skin; moles left cheek/right jaw/neck; center-part black jaw bob, no fringe.
STYLE/LIGHT: 35mm photo, grain, matte skin, teal/ochre/cream/black only; soft 4300K key 45° left, dim cool rim right, deep shadows; no flash/gloss/filter.
TEMPLATE [LOCK]+[STYLE] {pose=3/4, chin level}{wardrobe=black knit}{camera=85mm eye-level waist-up}{scene=teal wall}; negative: lookalike, mole/hairline change, neon.
SCENES, same LOCK: 1 ochre coat, rainy market, umbrella; 2 cream shirt, night train, reading, face 3/4; 3 black blazer, dawn rooftop, arms crossed.
CHECK pass/fail: moles/hairline exact? eyes/brows/nose/lips same? key left/rim right, warm? 4 colours only? grain/matte skin/5-finger hands? Any no=reject; rerun seed/{scene}, never edit LOCK.`;

// Gate is 1-1000 characters; fail loudly rather than write a bad entry.
const chars = [...entry].length;
const required = ["Mara Venn", "4300K", "{pose=", "{scene=", "CHECK pass/fail"];
if (chars < 1 || chars > 1000 || !entry.trim()) {
  throw new Error(`entry length ${chars} outside 1-1000`);
}
for (const term of required) {
  if (!entry.includes(term)) throw new Error(`entry missing: ${term}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
