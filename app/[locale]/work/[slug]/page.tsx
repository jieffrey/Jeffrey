import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { ogImage } from "@/lib/site";
import { localize } from "@/lib/data/localized";
import { PROJECTS, getProject, type ProjectScreenshot } from "@/lib/data/projects";
import DetailShell, { DetailBlock, DetailMeta } from "@/common/components/detail/DetailShell";
import { cn } from "@/lib/utils";
import ProjectMockup from "@/modules/work/components/ProjectMockup";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!project || !hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "workDetail" });
  const title = t("metaTitle", { title: project.title });
  const description = localize(project.summary, locale);
  const path = `/work/${project.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: {
        ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}${path}`])),
        "x-default": `/${routing.defaultLocale}${path}`,
      },
    },
    openGraph: {
      title,
      description,
      url: `/${locale}${path}`,
      type: "article",
      images: [ogImage(project.slug)],
    },
  };
}

export default async function WorkDetailPage({ params }: PageProps) {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!project || !hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "workDetail" });
  const l = <T,>(value: Record<Locale, T>) => localize(value, locale);

  const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length];
  const web = project.screenshots.filter((shot) => shot.width >= shot.height);
  const phone = project.screenshots.filter((shot) => shot.width < shot.height);

  return (
    <DetailShell
      back={{ href: "/#work", label: t("back") }}
      eyebrow={[t("eyebrow"), l(project.kind)]}
      title={project.title}
      lead={l(project.summary)}
      hero={
        <ProjectMockup
          face={project.face}
          frameWidth={{ mobile: 100, desktop: 1210 }}
          priority
          label={t("mockupAlt", { title: project.title })}
        />
      }
      meta={
        <>
          <DetailMeta label={t("role")}>{l(project.role)}</DetailMeta>
          <DetailMeta label={t("year")}>{project.year}</DetailMeta>
          <DetailMeta label={t("status")}>{t(`statuses.${project.status}`)}</DetailMeta>
          <DetailMeta label={t("stack")}>
            <ul className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-hair px-2.5 py-1 font-mono text-xs"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </DetailMeta>
        </>
      }
      next={{
        href: `/work/${next.slug}`,
        label: t("next"),
        title: next.title,
      }}
    >
      <DetailBlock title={t("problem")}>
        <p>{l(project.problem)}</p>
      </DetailBlock>
      <DetailBlock title={t("built")}>
        <p>{l(project.built)}</p>
      </DetailBlock>
      {project.steps && (
        <DetailBlock title={t("steps")}>
          <ol className="flex flex-col gap-6">
            {l(project.steps).map((step, i) => (
              <li key={step.title} className="flex gap-5">
                <span
                  aria-hidden
                  className="flex size-9 shrink-0 items-center justify-center rounded-full bg-lime font-mono text-sm font-medium text-ink-static"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-bold text-ink">{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </DetailBlock>
      )}
      <DetailBlock title={t("highlights")}>
        <ul className="flex flex-col gap-4">
          {l(project.highlights).map((highlight) => (
            <li key={highlight} className="border-t border-hair pt-4">
              {highlight}
            </li>
          ))}
        </ul>
      </DetailBlock>
      {project.screenshots.length > 0 && (
        <DetailBlock title={t("screenshots")} wide>
          <div className="flex flex-col gap-4">
            {web.length > 0 && (
              <ul className="grid gap-4 sm:grid-cols-2">
                {web.map((shot, i) => (
                  <Screenshot
                    key={shot.src}
                    shot={shot}
                    alt={l(shot.alt)}
                    // An odd one out leads the grid at full width.
                    className={web.length % 2 && i === 0 ? "sm:col-span-2" : undefined}
                  />
                ))}
              </ul>
            )}
            {phone.length > 0 && (
              <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {phone.map((shot) => (
                  <Screenshot key={shot.src} shot={shot} alt={l(shot.alt)} />
                ))}
              </ul>
            )}
            <p className="font-mono text-xs tracking-chip text-muted">
              {t("screenshotsNote")}
            </p>
          </div>
        </DetailBlock>
      )}
      {project.links.length > 0 && (
        <DetailBlock title={t("links")}>
          <ul className="flex flex-wrap gap-3">
            {project.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-[52px] items-center rounded-full bg-ink px-6 text-base font-semibold text-paper"
                >
                  {t(`linkKinds.${link.kind}`)}
                  {link.name && ` · ${link.name}`}
                </a>
              </li>
            ))}
          </ul>
        </DetailBlock>
      )}
    </DetailShell>
  );
}

function Screenshot({
  shot,
  alt,
  className,
}: {
  shot: ProjectScreenshot;
  alt: string;
  className?: string;
}) {
  return (
    <li className={cn("overflow-hidden rounded-2xl border border-hair", className)}>
      <a href={shot.src} target="_blank" rel="noreferrer" className="block">
        <Image
          src={shot.src}
          alt={alt}
          width={shot.width}
          height={shot.height}
          sizes="(min-width: 961px) 840px, 100vw"
          className="h-auto w-full"
        />
      </a>
    </li>
  );
}
