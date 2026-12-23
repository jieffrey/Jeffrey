"use client";
import { useRef } from "react";
import { useFormatter, useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { gsap, useGSAP } from "@/lib/gsap";
import { localize } from "@/lib/data/localized";
import type { Project } from "@/lib/data/projects";
import { motionOn } from "@/lib/motion";
import { cn } from "@/lib/utils";
import ProjectMockup from "./ProjectMockup";

export type ProjectRank = "primary" | "secondary" | "tertiary" | "wide";

const SPAN: Record<ProjectRank, string> = {
  primary: "min-[961px]:col-span-7 min-[961px]:row-span-2",
  secondary: "min-[961px]:col-span-5 min-[961px]:col-start-8",
  tertiary: "min-[961px]:col-span-4 min-[961px]:mt-10",
  wide: "min-[961px]:col-span-6 min-[961px]:mt-10",
};

/** Width of the art: vw on small screens, px in the grid. */
const FRAME: Record<ProjectRank, { mobile: number; desktop: number }> = {
  primary: { mobile: 100, desktop: 760 },
  secondary: { mobile: 100, desktop: 540 },
  tertiary: { mobile: 100, desktop: 430 },
  wide: { mobile: 100, desktop: 620 },
};

interface ProjectCardProps {
  project: Project;
  index: number;
  /**
   * Place in the hierarchy: primary (7 columns × 2 rows, 720px art),
   * secondary (5 columns) or tertiary (4 columns, row of three) or
   * wide (6 columns, row of two).
   */
  rank: ProjectRank;
}

/**
 * One project in the hierarchical grid. The art reveals with a clip-path
 * curtain from the bottom. The devices in the mockup shift by depth with the
 * scroll and the cursor, and the whole frame tilts a little (±4°, elastic
 * return).
 */
export default function ProjectCard({ project, index, rank }: ProjectCardProps) {
  const primary = rank === "primary";
  // Cards of one row reveal one after the other.
  const order = rank === "tertiary" ? index % 3 : rank === "wide" ? index % 2 : index;
  const t = useTranslations("work");
  const locale = useLocale();
  const format = useFormatter();
  const root = useRef<HTMLAnchorElement>(null);
  const art = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const card = root.current;
      const frame = art.current;
      if (!card || !frame || !motionOn()) return;

      gsap.fromTo(
        frame,
        { clipPath: "inset(100% 0% 0% 0% round 24px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 24px)",
          duration: 1.5,
          ease: "expo.inOut",
          delay: order * 0.14,
          scrollTrigger: { trigger: card, start: "top 85%" },
        },
      );
      // The devices drift apart while the card crosses the screen.
      gsap.fromTo(
        frame,
        { "--sy": -1 },
        {
          "--sy": 1,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
      gsap.from(card.querySelectorAll("[data-text]"), {
        y: 40,
        opacity: 0,
        stagger: 0.08,
        duration: 1.1,
        ease: "expo.out",
        delay: 0.35 + order * 0.14,
        scrollTrigger: { trigger: card, start: "top 85%" },
      });

      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      const onMove = (e: PointerEvent) => {
        const box = card.getBoundingClientRect();
        const x = ((e.clientX - box.left) / box.width - 0.5) * 2;
        const y = ((e.clientY - box.top) / box.height - 0.5) * 2;
        gsap.to(frame, {
          "--px": x,
          "--py": y,
          rotateY: x * 4,
          rotateX: -y * 4,
          transformPerspective: 900,
          duration: 0.5,
          ease: "power3.out",
        });
      };
      const onLeave = () => {
        gsap.to(frame, {
          "--px": 0,
          "--py": 0,
          rotateY: 0,
          rotateX: 0,
          duration: 1,
          ease: "elastic.out(1, 0.5)",
        });
      };
      card.addEventListener("pointermove", onMove);
      card.addEventListener("pointerleave", onLeave);
      return () => {
        card.removeEventListener("pointermove", onMove);
        card.removeEventListener("pointerleave", onLeave);
      };
    },
    { scope: root, dependencies: [order] },
  );

  const label = [
    format.number(index + 1, { minimumIntegerDigits: 2 }),
    primary ? t("rank.featured") : null,
    t(`rank.${project.type}`),
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <Link
      ref={root}
      href={`/work/${project.slug}`}
      data-cursor="open"
      aria-label={t("open", { title: project.title })}
      className={cn(
        "group relative col-span-12 flex flex-col gap-3.5 grid-on:outline-[1.5px] grid-on:outline-offset-[6px] grid-on:outline-blue grid-on:outline-dashed",
        SPAN[rank],
      )}
    >
      <span
        aria-hidden
        className="absolute top-3 left-3 z-10 hidden rounded bg-blue px-2 py-1 font-mono text-[11px] text-print uppercase grid-on:block"
      >
        {t(`overlay.${rank}`)}
      </span>
      <div
        ref={art}
        className={cn(
          "relative overflow-hidden rounded-3xl transition-shadow duration-300 will-change-transform [transform-style:preserve-3d] group-hover:shadow-[0_30px_60px_-30px] group-hover:shadow-ink-static/50",
          primary ? "h-[340px] min-[721px]:h-[480px] min-[961px]:h-[720px]"
            : "h-[260px] min-[721px]:h-[400px]",
          (rank === "secondary" || rank === "tertiary") && "min-[961px]:h-[280px]",
        )}
      >
        <ProjectMockup face={project.face} frameWidth={FRAME[rank]} />
      </div>
      <span data-text className="font-mono text-xs tracking-chip text-muted uppercase">
        {label}
      </span>
      <h3
        data-text
        className={cn(
          "font-extrabold tracking-[-0.03em]",
          primary ? "text-[44px] leading-none" : "text-[28px] leading-tight",
        )}
      >
        {project.title}
      </h3>
      <p data-text className="max-w-[46ch] text-base leading-normal text-muted">
        {localize(project.summary, locale)}
      </p>
      <ul data-text className="flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-hair px-2.5 py-1.5 font-mono text-xs"
          >
            {tag}
          </li>
        ))}
      </ul>
    </Link>
  );
}
