import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { ogImage } from "@/lib/site";
import { ACHIEVEMENTS, getAchievement } from "@/lib/data/achievements";
import { localize } from "@/lib/data/localized";
import DetailShell, { DetailBlock, DetailMeta } from "@/common/components/detail/DetailShell";
import AchievementPrint from "@/modules/cabinet/components/AchievementPrint";

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return ACHIEVEMENTS.map((achievement) => ({ slug: achievement.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const achievement = getAchievement(slug);
  if (!achievement || !hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "achievementDetail" });
  const title = t("metaTitle", { title: localize(achievement.title, locale) });
  const description = localize(achievement.about, locale);
  const path = `/achievements/${achievement.slug}`;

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
      images: [ogImage("home")],
    },
  };
}

export default async function AchievementDetailPage({ params }: PageProps) {
  const { locale, slug } = await params;
  const achievement = getAchievement(slug);
  if (!achievement || !hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale });
  const title = localize(achievement.title, locale);
  const kind = t(`cabinet.kinds.${achievement.kind}`);
  const next =
    ACHIEVEMENTS[(ACHIEVEMENTS.indexOf(achievement) + 1) % ACHIEVEMENTS.length];

  return (
    <DetailShell
      back={{ href: "/#cabinet", label: t("achievementDetail.back") }}
      eyebrow={[kind, localize(achievement.date, locale)]}
      title={title}
      lead={localize(achievement.about, locale)}
      hero={
        <AchievementPrint
          achievement={achievement}
          sizes="(min-width: 961px) 700px, 80vw"
          priority
          className="size-full"
        />
      }
      meta={
        <>
          <DetailMeta label={t("achievementDetail.kind")}>{kind}</DetailMeta>
          <DetailMeta label={t("achievementDetail.issuer")}>
            {localize(achievement.issuer, locale)}
          </DetailMeta>
          <DetailMeta label={t("achievementDetail.date")}>
            {localize(achievement.date, locale)}
          </DetailMeta>
          {achievement.credentialUrl && (
            <DetailMeta label={t("achievementDetail.credential")}>
              <a
                href={achievement.credentialUrl}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4"
              >
                {t("achievementDetail.credentialLink")}
              </a>
            </DetailMeta>
          )}
        </>
      }
      next={{
        href: `/achievements/${next.slug}`,
        label: t("achievementDetail.next"),
        title: localize(next.title, locale),
      }}
    >
      <DetailBlock title={t("achievementDetail.built")}>
        <p>{localize(achievement.built, locale)}</p>
      </DetailBlock>
      {achievement.image && (
        <DetailBlock title={t("achievementDetail.proof")}>
          <Image
            src={achievement.image.src}
            alt={t("achievementDetail.proofAlt", { title })}
            width={achievement.image.width}
            height={achievement.image.height}
            className="h-auto w-full rounded-2xl border border-hair"
          />
        </DetailBlock>
      )}
    </DetailShell>
  );
}
