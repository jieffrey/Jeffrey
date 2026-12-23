import type { CSSProperties } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { Achievement } from "@/lib/data/achievements";
import { cn } from "@/lib/utils";
import AchievementObject from "./AchievementObject";
import s from "./achievement-print.module.css";

/** Largest print on the 90 × 56 em stage, in stage em. */
const MAX_WIDTH = 58;
const MAX_HEIGHT = 41;

interface AchievementPrintProps {
  achievement: Achievement;
  /** `sizes` of the print, for the certificate image. */
  sizes: string;
  priority?: boolean;
  className?: string;
}

/**
 * An achievement hung on a line with two pegs, like the prints on The Line:
 * the certificate itself, or a small drawing where there is none. Scales with
 * its container. Decorative; the page around it says what it is.
 */
export default function AchievementPrint({
  achievement,
  sizes,
  priority,
  className,
}: AchievementPrintProps) {
  const { image, art, tone } = achievement;

  // Nothing to hang: the plain object.
  if (!image && !art) return <AchievementObject kind={achievement.kind} className={className} />;

  const ratio = image ? image.width / image.height : 1.5;
  const width = Math.min(MAX_WIDTH, MAX_HEIGHT * ratio);

  return (
    <div aria-hidden className={cn(s.frame, s[tone], className)}>
      <div className={s.stage}>
        <svg className={s.rope} viewBox="0 0 200 10" preserveAspectRatio="none">
          <path d="M0 1Q100 8 200 1" vectorEffect="non-scaling-stroke" />
        </svg>
        <div
          className={s.print}
          style={{ "--w": width, aspectRatio: ratio } as CSSProperties}
        >
          <i className={s.peg} />
          <i className={s.peg} />
          <div className={cn(s.sheet, art === "pull-shark" && s.dark)}>
            {image ? (
              <Image
                src={image.src}
                alt=""
                fill
                priority={priority}
                sizes={sizes}
                className="object-cover"
              />
            ) : art === "duolingo" ? (
              <DuolingoArt />
            ) : art === "pull-shark" ? (
              <PullSharkArt />
            ) : (
              <PendingArt />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function PendingArt() {
  const t = useTranslations("achievementArt");
  return (
    <div className={s.pending}>
      <b>UKK</b>
      <small>{t("pending")}</small>
    </div>
  );
}

function DuolingoArt() {
  const t = useTranslations("achievementArt");
  return (
    <div className={s.score}>
      <span className={s.bubble}>Hello!</span>
      <span className={s.bubble}>Halo!</span>
      <b>129</b>
      <small>{t("duolingo")}</small>
    </div>
  );
}

/** Level three takes 128 merged pull requests: one dot each, 16 × 8. */
function PullSharkArt() {
  const t = useTranslations("achievementArt");
  return (
    <div className={s.merges}>
      <svg viewBox="0 0 160 80">
        {Array.from({ length: 128 }, (_, i) => (
          <circle key={i} cx={(i % 16) * 10 + 5} cy={Math.floor(i / 16) * 10 + 5} r="3.4" />
        ))}
      </svg>
      <p>
        <b>×3</b>
        <small>{t("merges")}</small>
      </p>
    </div>
  );
}
