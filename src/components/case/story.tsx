import type { Block } from "@/content/types";
import { RichText } from "./rich-text";

type Of<T extends Block["type"]> = Extract<Block, { type: T }>;

/** One claim split into parts, each beside the lines that support it, or the lack of them. */
export function Proof({ block, tint }: { block: Of<"proof">; tint: string }) {
  return (
    <figure>
      <div className="rounded-sm border-[1.5px] border-ink bg-white p-5 sm:p-7">
        <p className="font-display text-2xl tracking-tight text-ink">{block.claim}</p>
        <dl className="mt-5">
          {block.parts.map((p) => (
            <div
              key={p.part}
              className="grid gap-x-6 gap-y-1 border-t border-line py-4 sm:grid-cols-[8.5rem_minmax(0,1fr)_14rem] sm:items-center"
            >
              <dt className="label">{p.part}</dt>
              <dd className="text-[1.1875rem] leading-snug text-ink">{p.says}</dd>
              <dd
                className={`mt-2 flex items-center gap-3 rounded-sm px-4 py-3 sm:mt-0 ${
                  p.found ? "bg-tint-green" : tint
                }`}
              >
                <Mark found={p.found} />
                <span>
                  <span className="block font-bold text-ink">{p.found ? "Found" : "Source not found"}</span>
                  <span className="block font-mono text-[0.875rem]">{p.lines}</span>
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <figcaption className="mt-3 text-[0.9375rem] text-muted">{block.note}</figcaption>
    </figure>
  );
}

function Mark({ found }: { found: boolean }) {
  return (
    <svg aria-hidden width="22" height="22" viewBox="0 0 22 22" fill="none" strokeWidth="2.5" className="shrink-0">
      {found ? (
        <path d="m4 12 5 5L18 6" className="stroke-ink" />
      ) : (
        <path d="m5 5 12 12M17 5 5 17" className="stroke-accent-strong" />
      )}
    </svg>
  );
}

/** How one label changes over time. */
export function States({ block, tint }: { block: Of<"states">; tint: string }) {
  const tone = { gap: tint, known: "bg-tint-peach", traced: "bg-tint-green" };
  return (
    <ol className="grid gap-x-6 gap-y-8 sm:grid-cols-3">
      {block.items.map((s, i) => (
        <li key={s.label}>
          <div className="flex items-center gap-3">
            <span className="tag text-accent-strong">{i + 1}</span>
            <span aria-hidden className="h-px flex-1 bg-ink" />
          </div>
          <p
            className={`mt-4 rounded-sm px-4 py-6 font-display text-[1.375rem] leading-tight tracking-tight text-ink ${tone[s.tone]}`}
          >
            {s.label}
          </p>
          <p className="mt-3">{s.detail}</p>
        </li>
      ))}
    </ol>
  );
}

/** The same step in two voices. Dashed is proposed by AI; solid comes from the code. */
export function Voices({ block }: { block: Of<"voices"> }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {block.items.map((v) => (
        <div
          key={v.source}
          className={`flex flex-col rounded-sm border-[1.5px] p-6 ${
            v.code ? "border-ink bg-ink text-white" : "border-dashed border-ink bg-white"
          }`}
        >
          <p className={`tag ${v.code ? "text-white" : "text-accent-strong"}`}>{v.source}</p>
          <p
            className={`mt-8 text-[1.375rem] leading-snug ${
              v.code ? "font-mono" : "font-display tracking-tight text-ink"
            }`}
          >
            {v.says}
          </p>
          <p className={`mt-auto pt-8 ${v.code ? "" : "text-muted"}`}>{v.role}</p>
        </div>
      ))}
    </div>
  );
}

/** A single line that turns the story. */
export function Turn({ block }: { block: Of<"turn"> }) {
  return (
    <p className="max-w-[17em] py-4 font-display text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.12] tracking-tight text-balance text-ink">
      <RichText>{block.text}</RichText>
    </p>
  );
}
