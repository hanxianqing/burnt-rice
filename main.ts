// Save the Burnt Rice: exactly three short steps to rescue the edible top layer.
// Step 1 stops the cooking and keeps hands off the scorched bottom; step 2 lifts
// only the top 300g out and lets a slice of bread trap the burnt smell for 5 minutes;
// step 3 keeps the saved rice fluffy and fries the scorched layer with an egg,
// so nothing is wasted. Gate: 1 to 280 characters, exactly three steps; this text
// is 272 characters, verified by running main.ts twice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const steps = [
  "Kill the heat and rest the pot 10 minutes — never stir or scrape.",
  "Spoon the top 300g into a bowl, leaving the burnt crust behind; lay bread on top, lid on, 5 minutes to kill the smell.",
  "Fluff with a fork and serve; fry the burnt crust with an egg — nothing wasted.",
];
const rescue = steps.map((step, i) => `${i + 1}. ${step}`).join("\n");

const limit = 280;
const chars = [...rescue].length;
if (steps.length !== 3) {
  throw new Error(`expected exactly 3 steps, got ${steps.length}`);
}
if (chars < 1 || chars > limit) {
  throw new Error(`rescue is ${chars} characters; the gate allows 1 to ${limit}`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), rescue, "utf8");
console.log(rescue);
console.error(`entry.txt: ${chars} characters, ${steps.length} steps`);
