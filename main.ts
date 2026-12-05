// One Pan, One Perfect Omelette — writes the recipe text to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = [
  "Golden Mushroom-Cheese Omelette (serves 1)",
  "3 eggs (150g), 15ml milk, 1/4 tsp salt, pinch pepper, 10g butter, 5ml oil, 60g mushrooms (3mm slices), 1 garlic clove minced, 30g spinach, 40g cheddar, 5g chives.",
  "1. Whisk eggs, milk, salt, pepper 15 sec, blended.",
  "2. Medium-high heat, 20cm pan + oil: mushrooms 3-4 min till golden; garlic 30 sec; spinach 30 sec wilted. Set aside.",
  "3. Wipe pan, medium-low heat, melt butter till foaming (~30 sec). Add eggs.",
  "4. Stir gently 20 sec, pushing set egg to centre; tilt so runny egg fills gaps. Cook 1 min: edges set, centre glossy.",
  "5. Add mushroom mix + cheddar to one half, fold over, cook 30 sec.",
  "6. Slide onto plate, rest 1 min, scatter chives.",
  "Variations: a) 50g salmon + 5g dill + lemon zest, no mushrooms. b) 60g cooked potato + 1/2 tsp paprika + 40g feta, no cheddar.",
  "Tips: 1) Brief whisk, room-temp eggs = fluffy. 2) Medium-low heat, remove while glossy: golden, custardy, carryover finishes. 3) Never press or cook dry: high heat = rubbery.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
