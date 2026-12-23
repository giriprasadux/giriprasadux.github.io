import type { Block, CaseStudy } from "./types";

/** Keys that hold addresses, ids or settings rather than words someone reads. */
const skip = new Set([
  "type",
  "src",
  "href",
  "embed",
  "alt",
  "id",
  "tone",
  "flow",
  "poster",
  "motion",
  "still",
  "matches",
]);

function count(value: unknown, folded: boolean): { words: number; pictures: number } {
  if (typeof value === "string") return { words: value.match(/\S+/g)?.length ?? 0, pictures: 0 };
  if (Array.isArray(value)) return value.reduce(add(folded), { words: 0, pictures: 0 });
  if (!value || typeof value !== "object") return { words: 0, pictures: 0 };
  const block = value as Partial<Block> & Record<string, unknown>;
  if (block.type === "more" && !folded) return { words: 0, pictures: 0 };
  const own = { words: 0, pictures: "picture" in block || "poster" in block ? 1 : 0 };
  return Object.entries(block)
    .filter(([key]) => !skip.has(key))
    .map(([, v]) => v)
    .reduce(add(folded), own);
}

const add = (folded: boolean) => (sum: { words: number; pictures: number }, v: unknown) => {
  const c = count(v, folded);
  return { words: sum.words + c.words, pictures: sum.pictures + c.pictures };
};

/**
 * Minutes to read at 230 words a minute, with 12 seconds for each picture.
 * Folded detail counts only when `folded` is true, because a skimming reader leaves it closed.
 */
export function readMinutes(study: CaseStudy, folded = true) {
  const { words, pictures } = count([study.lead, study.sections], folded);
  return Math.max(1, Math.round(words / 230 + pictures / 5));
}
