import type { Block } from "@/content/types";
import { RichText } from "./rich-text";

type JourneyBlock = Extract<Block, { type: "journey" }>;
type Flow = JourneyBlock["stages"][number]["flow"];

/** One stretch of the work line per stage. Ink is work moving; coral is where it breaks. */
const lines: Record<Flow, { ink: string[]; coral?: string[] }> = {
  clear: { ink: ["M8 32H180"] },
  stuck: {
    ink: ["M0 32H44", "M136 32H180"],
    coral: ["M44 32C70 32 106 6 110 22S58 54 62 34S112 4 120 26S74 60 84 42S116 32 136 32"],
  },
  repeat: {
    ink: ["M0 32H64", "M116 32H180"],
    coral: ["M64 32C92 32 116 34 116 20S100 6 90 6S64 8 64 20S88 32 116 32"],
  },
  wait: { ink: ["M0 32H62", "M118 32H180"], coral: ["M82 18V46", "M98 18V46"] },
  leave: { ink: ["M0 32H36", "M148 32H172"], coral: ["M36 32C60 32 52 58 92 58S124 32 148 32"] },
};

function FlowLine({ flow, first, last }: { flow: Flow; first: boolean; last: boolean }) {
  const { ink, coral = [] } = lines[flow];
  return (
    <svg aria-hidden className="journey-line" viewBox="0 0 180 64" preserveAspectRatio="none" fill="none">
      <g strokeWidth="2.5" strokeLinecap="round">
        {ink.map((d) => (
          <path key={d} d={d} className="stroke-ink" vectorEffect="non-scaling-stroke" />
        ))}
        {coral.map((d) => (
          <path key={d} d={d} className="stroke-accent" vectorEffect="non-scaling-stroke" />
        ))}
        {/* A zero-length round stroke stays a circle when the line stretches. */}
        {first && <path d="M8 32h0" strokeWidth="13" className="stroke-ink" vectorEffect="non-scaling-stroke" />}
        {last && <path d="M172 32h0" strokeWidth="13" className="stroke-ink" vectorEffect="non-scaling-stroke" />}
      </g>
    </svg>
  );
}

export function Journey({ block, tint }: { block: JourneyBlock; tint: string }) {
  const [does, breaks, response] = block.lanes;

  return (
    <figure className="journey">
      {block.about && (
        <dl className="grid gap-x-8 gap-y-4 border-y border-line py-5 sm:grid-cols-3">
          {block.about.map((a) => (
            <div key={a.term}>
              <dt className="label">{a.term}</dt>
              <dd className="mt-0.5">{a.detail}</dd>
            </div>
          ))}
        </dl>
      )}

      <ol className="journey-map">
        {block.stages.map((s, i) => (
          <li key={s.title} className="journey-stage">
            <h4 className="journey-title">
              <span className="tag block text-accent-strong">{String(i + 1).padStart(2, "0")}</span>{" "}
              <span className="mt-1 block font-display text-xl leading-snug tracking-tight text-ink">{s.title}</span>
            </h4>
            <FlowLine flow={s.flow} first={i === 0} last={i === block.stages.length - 1} />
            <dl className="journey-lanes">
              <dt className="label">{does}</dt>
              <dd>
                <RichText>{s.does}</RichText>
              </dd>
              <dt className="label">{breaks}</dt>
              <dd>
                {s.breaks ? (
                  <div
                    className={`h-full rounded-sm border-[1.5px] p-3 ${
                      s.breaks.observed ? `border-transparent ${tint}` : "border-dashed border-accent-strong"
                    }`}
                  >
                    <p className="font-bold text-ink">{s.breaks.title}</p>
                    <p className="mt-1">{s.breaks.detail}</p>
                  </div>
                ) : (
                  <p className="text-muted">No break recorded</p>
                )}
              </dd>
              <dt className="label">{response}</dt>
              <dd>
                <p className="h-full rounded-sm border-[1.5px] border-ink bg-white p-3">{s.response}</p>
              </dd>
            </dl>
          </li>
        ))}
      </ol>

      <figcaption className="mt-6 text-[0.9375rem] text-muted">
        <span className="flex flex-wrap gap-x-6 gap-y-2">
          <span className="flex items-center gap-2">
            <span aria-hidden className={`size-4 shrink-0 rounded-sm ${tint}`} />
            {block.key.observed}
          </span>
          <span className="flex items-center gap-2">
            <span
              aria-hidden
              className="size-4 shrink-0 rounded-sm border-[1.5px] border-dashed border-accent-strong"
            />
            {block.key.reported}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
