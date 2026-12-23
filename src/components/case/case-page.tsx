import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Blocks } from "./blocks";
import { Contents } from "./contents";
import { Motion } from "./media";
import { RevealRoot } from "@/components/reveal-root";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { cases, projects, quickCases } from "@/content/projects";
import { readMinutes } from "@/content/read-time";
import type { Section } from "@/content/types";
import { LengthSwitch, type Length } from "./length-switch";

/** Page title and description, for either length. */
export function caseMetadata(slug: string, length: Length): Metadata {
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title}${length === "quick" ? " (quick read)" : ""} | Giri Prasad`,
    description: project.summary,
    alternates: { canonical: `/work/${slug}/` },
  };
}

/** The box at the end of each version, pointing to the other one. */
const other: Record<Length, { to: Length; title: string; text: string; button: string }> = {
  quick: {
    to: "full",
    title: "Want the whole story?",
    text: "The full case study adds how I ran the research, the architects’ requirements, every design round, a fourth trust decision and the critique fixes.",
    button: "Go to the full case study",
  },
  full: {
    to: "quick",
    title: "Need the short version?",
    text: "The quick read tells the same story through one field and three design decisions, for when you have a few minutes.",
    button: "Go to the quick read",
  },
};

/** For each section of one version, the section to land on in the other. */
function sectionMap(full: Section[], quick: Section[], length: Length) {
  if (length === "quick") return Object.fromEntries(quick.flatMap((q) => (q.matches ? [[q.id, q.matches]] : [])));
  const order = full.map((s) => s.id);
  const map: Record<string, string> = {};
  full.forEach((s, i) => {
    let best: { id: string; at: number } | undefined;
    for (const q of quick) {
      const at = q.matches ? order.indexOf(q.matches) : -1;
      if (at >= 0 && at <= i && (!best || at > best.at)) best = { id: q.id, at };
    }
    if (best) map[s.id] = best.id;
  });
  return map;
}

export function CasePage({ slug, length }: { slug: string; length: Length }) {
  const at = projects.findIndex((p) => p.slug === slug);
  const project = projects[at];
  const full = cases[slug];
  const quick = quickCases[slug];
  const study = length === "quick" ? quick : full;
  if (!project || !study) notFound();

  // Only studies with a quick read get the switch.
  const lengths = quick && {
    versions: {
      full: { href: `/work/${slug}/`, minutes: readMinutes(full) },
      quick: { href: `/work/${slug}/quick/`, minutes: readMinutes(quick, false) },
    },
    map: sectionMap(full.sections, quick.sections, length),
  };

  const next = projects[(at + 1) % projects.length];
  // Long details get their own full-width rows, so they don’t leave a gap beside the introduction.
  const longMeta = study.meta.length > 4;
  // The other version, laid out invisibly in the same place, so the header is the same height in both
  // and the switch stays put under the reader's pointer.
  const twin = lengths ? (length === "quick" ? full : quick) : undefined;
  const contents = study.sections.map(({ id, title, label }) => ({ id, title: label ?? title }));

  return (
    <>
      <a
        href="#main"
        className="tag fixed left-4 top-4 z-30 -translate-y-24 rounded-full bg-ink px-5 py-3 text-white focus:translate-y-0"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <RevealRoot key={`${slug}-${length}`}>
          <article>
            <header className="resume-glow">
              <div className="shell pt-6 md:pt-10">
                <Link href="/#work" className="tag nav-link">
                  All work
                </Link>
                <p className="tag mt-8 text-accent-strong md:mt-12">
                  {project.index} <span aria-hidden>{"//"}</span> {project.context}
                  {/* With a quick read, the switch shows both times instead. */}
                  {!lengths && !project.noReadTime && (
                    <span className="text-muted">
                      <span aria-hidden>{" · "}</span>
                      <span className="sr-only">, </span>
                      {readMinutes(full)} min read
                    </span>
                  )}
                </p>
                <h1 className="mt-5 max-w-[15em] text-[clamp(2.5rem,5.4vw,4.75rem)] leading-[1.06]">{project.title}</h1>

                <div className={`pb-12 pt-8 md:pb-16 md:pt-10 ${longMeta ? "grid gap-10" : "grid-editorial"}`}>
                  <div>
                    <div className="grid">
                      <p className="text-[clamp(1.1875rem,1.7vw,1.4375rem)] leading-relaxed [grid-area:1/1]">
                        {study.lead}
                      </p>
                      {twin && (
                        <p
                          aria-hidden
                          className="invisible text-[clamp(1.1875rem,1.7vw,1.4375rem)] leading-relaxed [grid-area:1/1]"
                        >
                          {twin.lead}
                        </p>
                      )}
                    </div>
                    <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-4">
                      {study.links?.map((l) => (
                        <div key={l.href}>
                          <a
                            href={l.href}
                            {...(l.href.startsWith("#") ? {} : { target: "_blank", rel: "noopener" })}
                            className="btn inline-block rounded-full bg-accent px-7 py-3 text-[1.1875rem] font-bold text-white"
                          >
                            {l.label}
                            {!l.href.startsWith("#") && <span className="sr-only"> (opens in a new tab)</span>}
                          </a>
                          {l.note && <p className="mt-3 text-[0.9375rem] text-muted">{l.note}</p>}
                        </div>
                      ))}
                      {lengths && <LengthSwitch current={length} {...lengths} />}
                    </div>
                  </div>
                  <div className="grid">
                    <dl
                      className={
                        longMeta
                          ? `grid [grid-area:1/1] gap-x-10 border-t border-line sm:grid-cols-2 lg:grid-cols-3`
                          : `border-t border-line [grid-area:1/1]`
                      }
                    >
                      {study.meta.map((m) => (
                        <div key={m.term} className="border-b border-line py-3">
                          <dt className="label">{m.term}</dt>
                          <dd className="mt-0.5">{m.detail}</dd>
                        </div>
                      ))}
                    </dl>
                    {twin && (
                      <dl
                        aria-hidden
                        className={
                          longMeta
                            ? `invisible grid [grid-area:1/1] gap-x-10 border-t border-line sm:grid-cols-2 lg:grid-cols-3`
                            : `invisible border-t border-line [grid-area:1/1]`
                        }
                      >
                        {twin.meta.map((m) => (
                          <div key={m.term} className="border-b border-line py-3">
                            <dt className="label">{m.term}</dt>
                            <dd className="mt-0.5">{m.detail}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>
                </div>
              </div>

              <div className="shell">
                <figure>
                  <div className={`overflow-hidden rounded-sm p-[2.5%] ${project.tint}`}>
                    {study.hero.kind === "motion" ? (
                      <Motion still={study.hero.still} motion={study.hero.motion} />
                    ) : (
                      <Image
                        src={study.hero.picture.src}
                        alt={study.hero.picture.alt}
                        preload
                        sizes="(min-width: 82rem) 72rem, 94vw"
                        className="h-auto w-full"
                      />
                    )}
                  </div>
                  {study.hero.kind === "image" && study.hero.caption && (
                    <figcaption className="mt-3 text-[0.9375rem] text-muted">{study.hero.caption}</figcaption>
                  )}
                </figure>
              </div>
            </header>

            <div
              className={
                contents.length > 1
                  ? "shell grid grid-cols-[minmax(0,1fr)] gap-x-[clamp(2rem,5vw,5rem)] gap-y-10 pt-14 md:pt-24 min-[60rem]:grid-cols-[12.5rem_minmax(0,1fr)]"
                  : "shell pt-14 md:pt-24"
              }
            >
              {contents.length > 1 && (
                <Contents items={contents}>
                  {lengths && <LengthSwitch current={length} {...lengths} compact />}
                </Contents>
              )}
              <div className="grid grid-cols-[minmax(0,1fr)] gap-20 md:gap-28">
                {study.sections.map((s) => (
                  <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`}>
                    <div data-reveal="">
                      <h2 id={`${s.id}-title`} className="section-title">
                        {s.title}
                      </h2>
                      {s.lede && <p className="mt-3 text-xl text-muted">{s.lede}</p>}
                    </div>
                    <div className="mt-7 grid grid-cols-[minmax(0,1fr)] gap-8">
                      <Blocks blocks={s.blocks} tint={project.tint} />
                    </div>
                  </section>
                ))}
                {lengths && (
                  <aside aria-labelledby="other-length" className="rounded-sm border-[1.5px] border-ink p-6 sm:p-9">
                    <h2 id="other-length" className="section-title">
                      {other[length].title}
                    </h2>
                    <p className="mt-4 text-lg">{other[length].text}</p>
                    <Link
                      href={lengths.versions[other[length].to].href}
                      className="btn mt-7 inline-block rounded-full bg-ink px-7 py-3 text-[1.1875rem] font-bold text-white"
                    >
                      {other[length].button} · {lengths.versions[other[length].to].minutes} min
                    </Link>
                  </aside>
                )}
              </div>
            </div>
          </article>

          <nav aria-label="Next project" className="shell pt-28 md:pt-40">
            <div className="card">
              <div className="card-body">
                <span aria-hidden className="relative block h-px bg-line">
                  <span className="card-rule absolute inset-x-0 top-0 block h-0.5 bg-accent" />
                </span>
                <p className="tag pt-4 text-accent-strong">
                  Next <span aria-hidden>{"//"}</span>
                </p>
                <p className="mt-4 font-display text-[clamp(2rem,4.4vw,3.75rem)] leading-[1.08] tracking-tight text-ink">
                  <Link href={`/work/${next.slug}`} className="card-link">
                    {next.title}
                  </Link>
                </p>
                <p className="mt-3">{next.summary}</p>
                <span aria-hidden className="tag mt-6 inline-flex items-center gap-2.5 text-ink">
                  View project
                  <svg
                    className="card-arrow"
                    width="18"
                    height="10"
                    viewBox="0 0 18 10"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M0 5h16M12 1l4 4-4 4" />
                  </svg>
                </span>
              </div>
            </div>
          </nav>
        </RevealRoot>
      </main>
      <SiteFooter />
    </>
  );
}
