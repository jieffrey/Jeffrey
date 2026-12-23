import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { miniHeatLevels, type PrintFaceId } from "@/lib/data/line";
import { cn } from "@/lib/utils";
import s from "../line.module.css";

interface PrintFaceProps {
  face: PrintFaceId;
  /** Big text on the artwork, already localized. */
  title?: string;
  /** Hide the title and corner radius; used through CoverFace. */
  cover?: boolean;
}

const token = (name: string) => `var(--color-${name})`;

const MAP_PINS = [
  { x: 60, y: 40, fill: "yellow" },
  { x: 170, y: 80, fill: "print" },
  { x: 250, y: 30, fill: "print" },
  { x: 110, y: 130, fill: "print" },
];

const STACK_PILLS = [
  { label: "Next.js", x: 18, y: 18, rotate: -6, bg: "ink-static", fg: "paper-static" },
  { label: "Bun", x: 150, y: 26, rotate: 8, bg: "pink", fg: "ink-static" },
  { label: "Hono", x: 230, y: 62, rotate: -4, bg: "print", fg: "ink-static" },
  { label: "PostgreSQL", x: 30, y: 74, rotate: 4, bg: "blue", fg: "print" },
  { label: "Expo", x: 170, y: 104, rotate: -8, bg: "yellow", fg: "ink-static" },
  { label: "Tailwind", x: 60, y: 128, rotate: -3, bg: "teal", fg: "ink-static" },
];

/** Sorting bins on the SWMS print, one per class of the model. */
const BINS = [
  { key: "organic", x: 22, bg: "teal", fg: "ink-static" },
  { key: "paper", x: 118, bg: "blue", fg: "print" },
  { key: "plastic", x: 214, bg: "orange", fg: "ink-static" },
] as const;

/** Book spines on the library print. */
const BOOKS = [
  { x: 18, width: 24, height: 104, bg: "ink-static" },
  { x: 45, width: 32, height: 86, bg: "orange" },
  { x: 80, width: 20, height: 112, bg: "print" },
  { x: 103, width: 28, height: 94, bg: "pink" },
  { x: 134, width: 22, height: 106, bg: "blue" },
];

/** A made-up 7 × 7 code: three finder corners plus some noise. */
const QR = [
  "1110111",
  "1010101",
  "1110111",
  "0101100",
  "1110101",
  "1010010",
  "1110111",
];

const TROPHY_X = [40, 130, 220];
const MINI_HEAT = miniHeatLevels();

function Art({
  className,
  cover,
  children,
}: {
  className: string;
  cover?: boolean;
  children: ReactNode;
}) {
  return (
    <span className={cn(s.art, cover && s.cover, className)}>{children}</span>
  );
}

/** Illustrated artwork of a print. Purely decorative: the print labels it. */
export default function PrintFace({ face, title, cover }: PrintFaceProps) {
  const t = useTranslations("line.faces");
  const heading = title ? <span className={s.title}>{title}</span> : null;

  switch (face) {
    case "about":
      return (
        <Art className={s.fAbout} cover={cover}>
          <span className={s.photo}>
            <Image src="/images/Profile.jpg" alt="" width={236} height={280} />
          </span>
          <span className={s.sticker}>{t("thatsMe")}</span>
          <span className={s.sticker2}>{t("hi")}</span>
          {heading}
        </Art>
      );
    case "lapor":
      return (
        <Art className={s.fLapor} cover={cover}>
          {MAP_PINS.map((pin) => (
            <svg
              key={`${pin.x}-${pin.y}`}
              style={{ left: pin.x, top: pin.y }}
              width="28"
              height="36"
              viewBox="0 0 24 30"
            >
              <path
                d="M12 0C5.4 0 0 5.2 0 11.6 0 20 12 30 12 30s12-10 12-18.4C24 5.2 18.6 0 12 0z"
                fill={token(pin.fill)}
              />
              <circle cx="12" cy="11.5" r="4.5" fill={token("blue")} />
            </svg>
          ))}
          {heading}
        </Art>
      );
    case "wavy":
      return (
        <Art className={s.fWavy} cover={cover}>
          <span className={s.ticket}>
            <span>{t("admit")}</span>
            <b>{title}</b>
            <span>{t("seat")}</span>
          </span>
          {heading}
        </Art>
      );
    case "mst":
      return (
        <Art className={s.fMst} cover={cover}>
          <span className={s.gps} />
          <span className={cn(s.title, "max-w-[9ch]")}>{title}</span>
        </Art>
      );
    case "swms":
      return (
        <Art className={s.fSwms} cover={cover}>
          {BINS.map((bin) => (
            <span
              key={bin.key}
              className={s.bin}
              style={{ left: bin.x, background: token(bin.bg), color: token(bin.fg) }}
            >
              {t(`bins.${bin.key}`)}
            </span>
          ))}
          {heading}
        </Art>
      );
    case "absensi":
      return (
        <Art className={s.fAbsensi} cover={cover}>
          <svg className={s.clock} width="116" height="116" viewBox="0 0 116 116">
            <circle
              cx="58"
              cy="58"
              r="54"
              fill={token("print")}
              stroke={token("ink-static")}
              strokeWidth="4"
            />
            <path
              d="M58 58 36 47M58 58V20"
              fill="none"
              stroke={token("ink-static")}
              strokeWidth="6"
              strokeLinecap="round"
            />
            <circle cx="58" cy="58" r="6" fill={token("orange")} />
          </svg>
          <span className={s.clockCard}>
            <span>{t("clockIn")}</span>
            <b>09:00</b>
            <i>{t("onTime")}</i>
          </span>
          {heading}
        </Art>
      );
    case "library":
      return (
        <Art className={s.fLibrary} cover={cover}>
          {BOOKS.map((book) => (
            <span
              key={book.x}
              className={s.book}
              style={{
                left: book.x,
                width: book.width,
                height: book.height,
                background: token(book.bg),
              }}
            />
          ))}
          <span className={s.shelf} />
          <span className={s.qrCard}>
            <svg width="70" height="70" viewBox="0 0 7 7" shapeRendering="crispEdges">
              {QR.flatMap((row, y) =>
                Array.from(row, (cell, x) =>
                  cell === "1" ? (
                    <rect
                      key={`${x}-${y}`}
                      x={x}
                      y={y}
                      width="1"
                      height="1"
                      fill={token("ink-static")}
                    />
                  ) : null,
                ),
              )}
            </svg>
            <span>{t("scanToBorrow")}</span>
          </span>
          {heading}
        </Art>
      );
    case "now":
      return (
        <Art className={s.fNow} cover={cover}>
          <span className={s.nowLabel}>{t("nowLabel")}</span>
          <span className={s.miniHeat}>
            {MINI_HEAT.map((level, i) => (
              <i key={i} style={{ background: token(`heat-${level}`) }} />
            ))}
          </span>
          <span className={s.nowPlaying}>
            <span className={s.vinyl} />
            {t("track")}
          </span>
        </Art>
      );
    case "stack":
      return (
        <Art className={s.fStack} cover={cover}>
          {STACK_PILLS.map((pill) => {
            const style: CSSProperties = {
              left: pill.x,
              top: pill.y,
              transform: `rotate(${pill.rotate}deg)`,
              background: token(pill.bg),
              color: token(pill.fg),
            };
            return (
              <span key={pill.label} className={s.pill} style={style}>
                {pill.label}
              </span>
            );
          })}
          {heading}
        </Art>
      );
    case "cabinet":
      return (
        <Art className={s.fCabinet} cover={cover}>
          {TROPHY_X.map((x) => (
            <svg
              key={x}
              style={{ left: x }}
              width="64"
              height="72"
              viewBox="0 0 24 24"
              fill="none"
              stroke={token("ink-static")}
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M8 21h8" />
              <path d="M12 17v4" />
              <path d="M7 4h10v5a5 5 0 0 1-10 0z" />
              <path d="M17 5h3v2a3 3 0 0 1-3 3" />
              <path d="M7 5H4v2a3 3 0 0 0 3 3" />
            </svg>
          ))}
          {heading}
        </Art>
      );
    case "contact":
      return (
        <Art className={s.fContact} cover={cover}>
          <span className={s.contactBig}>
            {t("contactLead")}
            <em>{t("contactAccent")}</em>
          </span>
        </Art>
      );
  }
}
