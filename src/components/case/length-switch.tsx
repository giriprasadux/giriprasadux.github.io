"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";

export type Length = "full" | "quick";

type Props = {
  current: Length;
  /** Page addresses and reading times of both versions. */
  versions: Record<Length, { href: string; minutes: number }>;
  /** For each section on this page, the section to land on in the other version. */
  map: Record<string, string>;
  compact?: boolean;
};

const names: Record<Length, { long: string; short: string }> = {
  full: { long: "Full case study", short: "Full" },
  quick: { long: "Quick read", short: "Quick" },
};

/**
 * Two lengths of the same case study. Switching keeps your place: it lands on the
 * matching part of the story in the other version.
 */
export function LengthSwitch({ current, versions, map, compact }: Props) {
  const router = useRouter();

  function keepPlace(e: MouseEvent<HTMLAnchorElement>, to: Length) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    // The section whose top has passed the upper third of the screen is the one being read.
    const line = window.innerHeight / 3;
    let here: string | undefined;
    for (const s of document.querySelectorAll<HTMLElement>("article section[id]")) {
      if (s.getBoundingClientRect().top <= line) here = s.id;
    }
    const target = here && map[here];
    router.push(target ? `${versions[to].href}#${target}` : versions[to].href);
  }

  return (
    <nav aria-label="Case study length" className={compact ? "" : "inline-block"}>
      <ul
        className={`grid border-[1.5px] border-ink p-1 ${compact ? "gap-1 rounded-xl text-[0.9375rem]" : "grid-cols-2 rounded-full"}`}
      >
        {(["full", "quick"] as const).map((v) => {
          const on = v === current;
          return (
            <li key={v}>
              <Link
                href={versions[v].href}
                aria-current={on ? "page" : undefined}
                onClick={on ? undefined : (e) => keepPlace(e, v)}
                scroll={!on}
                className={`length-option flex min-h-11 items-center gap-2 whitespace-nowrap ${
                  compact ? "justify-between rounded-lg px-3" : "justify-center rounded-full px-5"
                } ${on ? "bg-ink text-white" : "text-ink"}`}
              >
                {compact ? (
                  <span className="font-bold">{names[v].long}</span>
                ) : (
                  <span className="font-bold">
                    <span className="sm:hidden">{names[v].short}</span>
                    <span className="max-sm:hidden">{names[v].long}</span>
                  </span>
                )}
                <span className={`font-mono text-[0.8125rem] ${on ? "text-white" : "text-muted"}`}>
                  {versions[v].minutes} min
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
