// make.fun Donut Duel: The 1 kg High-Protein Recipe entry
const entry = `1kg High-Protein Donuts — makes 20

Mix 1kg high-protein bread flour, 15g instant yeast, 120g caster sugar and 12g salt. Add 4 eggs, 380ml warm milk (40°C), 80g soft butter and 2 tsp vanilla. Knead 10–12 min until smooth and elastic (passes the windowpane test). Cover and proof 60–75 min at 28°C until doubled. Divide into 20 x 90g pieces, rest 10 min, then shape into rings and proof 30–40 min at 28°C until puffy. Fry at 175°C, 90 seconds per side, until deep golden. Drain on a rack.

Glaze 1 — Chocolate: melt 150g dark chocolate with 80ml warm cream.
Glaze 2 — Vanilla milk: whisk 200g icing sugar with 3 tbsp milk and 1 tsp vanilla.

Tips: 1) Hold oil at 170–180°C — cooler makes greasy donuts, hotter leaves raw centres. 2) Don't over-proof or the rings collapse in the oil. 3) Glaze while slightly warm for a thin, shiny set; eat the same day — high-protein flour stales fast, a 10-second microwave warm-up restores the soft crumb.`;

if (entry.length < 1 || entry.length > 1000 || entry.trim().length === 0) {
  throw new Error(`Entry must contain 1–1000 non-whitespace characters; got ${entry.length}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const { mkdir, writeFile } = require("node:fs/promises");
const { join } = require("node:path");

void (async () => {
  await mkdir(outputDir, { recursive: true });
  await writeFile(join(outputDir, "entry.txt"), entry, "utf8");
})();
