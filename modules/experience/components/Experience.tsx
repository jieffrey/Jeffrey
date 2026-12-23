"use client";
import { useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { gsap, useGSAP } from "@/lib/gsap";
import { EXPERIENCE } from "@/lib/data/experience";
import { localize } from "@/lib/data/localized";
import { getProject } from "@/lib/data/projects";
import { motionOn } from "@/lib/motion";
import SectionHeader from "@/common/components/section/SectionHeader";

/**
 * 05 — Roles. Manuscript grid: one text block (cols 4–12) with a margin for
 * the notes (cols 1–3), like a book page. Each role is a paragraph; its
 * period and organization sit in the margin.
 */
export default function Experience() {
  const t = useTranslations("experience");
  const locale = useLocale();
  const list = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      if (!list.current || !motionOn()) return;
      for (const row of gsap.utils.toArray<HTMLElement>("[data-role]", list.current)) {
        gsap.from(row.querySelectorAll("[data-reveal]"), {
          y: 48,
          opacity: 0,
          stagger: 0.07,
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: { trigger: row, start: "top 82%" },
        });
      }
    },
    { scope: list },
  );

  return (
    <section
      id="experience"
      data-section="experience"
      aria-labelledby="experience-title"
      className="relative overflow-x-clip bg-paper py-[104px] text-ink min-[721px]:py-[136px]"
    >
      <div className="relative mx-auto max-w-[1320px] px-pad">
        <SectionHeader id="experience" title={t.raw("title")} />
        <ol ref={list} className="mt-14 flex flex-col">
          {EXPERIENCE.map((entry) => {
            const project = entry.project ? getProject(entry.project) : undefined;
            return (
              <li
                key={entry.id}
                data-role
                className="grid grid-cols-12 gap-x-4 gap-y-5 border-t border-ink py-8 min-[961px]:py-10"
              >
                <div
                  data-reveal
                  className="col-span-12 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 grid-on:outline-[1.5px] grid-on:outline-offset-[6px] grid-on:outline-blue grid-on:outline-dashed min-[961px]:col-span-3 min-[961px]:flex-col min-[961px]:justify-start"
                >
                  <b className="text-lg leading-6">{localize(entry.organization, locale)}</b>
                  <span className="font-mono text-xs leading-6 tracking-chip text-muted uppercase">
                    {localize(entry.period, locale)}
                  </span>
                </div>
                <div className="col-span-12 grid-on:outline-[1.5px] grid-on:outline-offset-[6px] grid-on:outline-blue min-[961px]:col-span-9">
                  <h3
                    data-reveal
                    className="text-[clamp(28px,3.4vw,44px)] leading-tight font-extrabold tracking-[-0.03em]"
                  >
                    {localize(entry.role, locale)}
                  </h3>
                  <p
                    data-reveal
                    className="mt-3 max-w-[62ch] text-lg leading-relaxed text-muted"
                  >
                    {localize(entry.summary, locale)}
                  </p>
                  {entry.handled && (
                    <dl className="mt-8 grid gap-x-4 gap-y-8 min-[561px]:grid-cols-2 min-[1121px]:grid-cols-3">
                      {entry.handled.map((work) => (
                        <div key={work.area.en} data-reveal>
                          <dt className="font-bold">{localize(work.area, locale)}</dt>
                          {localize(work.items, locale).map((item) => (
                            <dd
                              key={item}
                              className="mt-2 max-w-[34ch] border-t border-hair pt-2 text-[15px] leading-normal text-muted"
                            >
                              {item}
                            </dd>
                          ))}
                        </div>
                      ))}
                    </dl>
                  )}
                  {project && (
                    <p data-reveal className="mt-6">
                      <Link
                        href={`/work/${project.slug}`}
                        data-cursor="open"
                        className="font-semibold underline underline-offset-4"
                      >
                        {t("project", { title: project.title })}
                      </Link>
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
