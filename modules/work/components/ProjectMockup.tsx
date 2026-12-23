import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import type { ProjectFace } from "@/lib/data/projects";
import { cn } from "@/lib/utils";
import s from "./project-mockup.module.css";

/** A device or sticker on the 90 × 60 em stage. */
interface Layer {
  /** Left and top of the layer, in stage em. */
  x: number;
  y: number;
  /** Width in stage em. Devices take their height from the screen. */
  w: number;
  /** Tilt in degrees: around X, Y and Z. */
  tilt?: [number, number, number];
  /** How far the layer moves with the pointer and the scroll. 0 is still. */
  depth?: number;
  /** x, y and w on the 60 × 60 em stage, for frames about as tall as wide. */
  square?: [number, number, number];
}

interface Device extends Layer {
  /** "card" is a dialog lifted out of the interface, without a device. */
  kind: "browser" | "phone" | "card";
  /** File under public/images/projects, without the extension. */
  src: string;
  /** The screen already has a status bar without a camera cut-out. */
  plain?: boolean;
  /** Width / height of the screen, where it isn't the usual one. */
  ratio?: number;
}

interface Sticker extends Layer {
  kind: "sticker";
  sticker: "ticket" | "accuracy" | "sos" | "pin" | "clock" | "qr" | "download" | "bottle";
}

interface Scene {
  className: string;
  layers: (Device | Sticker)[];
}

/** Later layers sit on top. */
const SCENES: Record<ProjectFace, Scene> = {
  wavy: {
    className: s.wavy,
    layers: [
      {
        kind: "browser",
        src: "wavy/venue-3d",
        x: 4,
        y: 5,
        w: 64,
        tilt: [14, 20, -5],
        depth: 0.6,
        square: [-9, 3, 58],
      },
      {
        kind: "phone",
        src: "wavy/mobile-ticket",
        x: 46,
        y: 16,
        w: 18.5,
        tilt: [10, 16, -7],
        depth: 1.3,
        square: [16, 21, 18],
      },
      {
        kind: "phone",
        src: "wavy/mobile-event",
        x: 64,
        y: 6,
        w: 21.5,
        tilt: [8, -16, 6],
        depth: 2,
        square: [34, 9, 21.5],
      },
      {
        kind: "sticker",
        sticker: "ticket",
        x: 5,
        y: 43,
        w: 25,
        tilt: [0, 0, -9],
        depth: 2.8,
        square: [1, 46, 21],
      },
    ],
  },
  swms: {
    className: s.swms,
    layers: [
      { kind: "browser", src: "swms/dashboard", x: 22, y: 4, w: 68, tilt: [16, -22, 5], depth: 0.6 },
      { kind: "phone", src: "swms/mobile-reports", x: 27, y: 16, w: 18.5, tilt: [8, -14, 5], depth: 1.3, plain: true },
      { kind: "phone", src: "swms/mobile-onboarding", x: 6, y: 7, w: 21, tilt: [8, 16, -6], depth: 2, plain: true },
      { kind: "sticker", sticker: "accuracy", x: 65, y: 41, w: 17, tilt: [0, 0, 8], depth: 2.8 },
    ],
  },
  mst: {
    className: s.mst,
    layers: [
      { kind: "browser", src: "mountain-safety-tracker/dashboard", x: 1, y: 6, w: 68, tilt: [14, 20, -4], depth: 0.6 },
      { kind: "phone", src: "mountain-safety-tracker/mobile-sos", x: 47, y: 17, w: 18, tilt: [10, 16, -6], depth: 1.3 },
      { kind: "phone", src: "mountain-safety-tracker/mobile-tracking", x: 64, y: 7, w: 21.5, tilt: [8, -16, 6], depth: 2 },
      { kind: "sticker", sticker: "sos", x: 7, y: 42, w: 14, tilt: [0, 0, -8], depth: 2.8 },
    ],
  },
  lapor: {
    className: s.lapor,
    layers: [
      { kind: "phone", src: "laporaja/mobile-home", x: 11, y: 14, w: 21, tilt: [6, 24, -8], depth: 0.8 },
      { kind: "phone", src: "laporaja/mobile-profile", x: 58, y: 14, w: 21, tilt: [6, -24, 8], depth: 0.8 },
      { kind: "phone", src: "laporaja/mobile-map", x: 33, y: 5, w: 24, tilt: [6, 0, 0], depth: 1.8 },
      { kind: "sticker", sticker: "pin", x: 72, y: 3, w: 11, tilt: [0, 0, 10], depth: 2.8 },
    ],
  },
  absensi: {
    className: s.absensi,
    layers: [
      { kind: "browser", src: "absensi/leave-requests", x: 26, y: 3, w: 60, tilt: [14, -20, 5], depth: 0.6, ratio: 1900 / 927 },
      { kind: "browser", src: "absensi/employee", x: 6, y: 20, w: 57, tilt: [12, 16, -4], depth: 1.4, ratio: 1900 / 927 },
      { kind: "card", src: "absensi/location-card", x: 60, y: 22, w: 22, tilt: [8, -14, 5], depth: 2.2, ratio: 558 / 703 },
      { kind: "sticker", sticker: "clock", x: 9, y: 5, w: 13, tilt: [0, 0, -8], depth: 2.8 },
    ],
  },
  library: {
    className: s.library,
    layers: [
      { kind: "browser", src: "tb-smart-library/login", x: 4, y: 4, w: 50, tilt: [14, 20, -6], depth: 0.6 },
      { kind: "browser", src: "tb-smart-library/landing", x: 25, y: 13, w: 62, tilt: [12, -18, 4], depth: 1.4 },
      { kind: "sticker", sticker: "qr", x: 11, y: 36, w: 16, tilt: [0, 0, -9], depth: 2.8 },
    ],
  },
  vidly: {
    className: s.vidly,
    layers: [
      { kind: "browser", src: "vidly/profile", x: 30, y: 2, w: 60, tilt: [14, -20, 5], depth: 0.6 },
      { kind: "browser", src: "vidly/landing", x: 1, y: 13, w: 62, tilt: [12, 18, -4], depth: 1.3 },
      { kind: "phone", src: "vidly/mobile-landing", x: 62, y: 9, w: 20.5, tilt: [8, -16, 6], depth: 2 },
      { kind: "sticker", sticker: "download", x: 50, y: 42, w: 13, tilt: [0, 0, -8], depth: 2.8 },
    ],
  },
  essence: {
    className: s.essence,
    layers: [
      { kind: "browser", src: "jieffrey-essence/landing", x: 22, y: 5, w: 66, tilt: [14, -20, 5], depth: 0.6 },
      { kind: "phone", src: "jieffrey-essence/mobile-product", x: 26, y: 17, w: 18.5, tilt: [8, -14, 5], depth: 1.3, plain: true },
      { kind: "phone", src: "jieffrey-essence/mobile-flash-sale", x: 6, y: 7, w: 21, tilt: [8, 16, -6], depth: 2, plain: true },
      { kind: "sticker", sticker: "bottle", x: 70, y: 32, w: 13, tilt: [0, 0, 9], depth: 2.8 },
    ],
  },
};

interface ProjectMockupProps {
  face: ProjectFace;
  /** `sizes` of a full-width image in this spot; devices take their share. */
  frameWidth: { mobile: number; desktop: number };
  priority?: boolean;
  /** Describes the picture. Leave out where the text next to it is enough. */
  label?: string;
}

/**
 * Product mockup of a project: real screens in 3D-tilted devices on the
 * project's color. The stage is drawn at 90 × 60 em and scales with its
 * container (container units, no script). Scenes with `square` layers switch
 * to a 60 × 60 em stage in tall frames, such as the primary card.
 *
 * Movement comes from three custom properties on any parent: `--px`, `--py`
 * (pointer) and `--sy` (scroll), each −1…1. Layers shift by their depth.
 */
export default function ProjectMockup({
  face,
  frameWidth,
  priority,
  label,
}: ProjectMockupProps) {
  const scene = SCENES[face];

  return (
    <div
      className={cn(s.frame, scene.className)}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <div className={cn(s.stage, scene.layers.some((layer) => layer.square) && s.adaptive)}>
        {scene.layers.map((layer) => {
          const share = layer.w / 90;
          return (
            <div key={layer.kind === "sticker" ? layer.sticker : layer.src} className={s.layer} style={place(layer)}>
              {layer.kind === "sticker" ? (
                <StickerArt sticker={layer.sticker} />
              ) : (
                <DeviceFrame kind={layer.kind} plain={layer.plain} ratio={layer.ratio}>
                  <Image
                    src={`/images/projects/${layer.src}.webp`}
                    alt=""
                    fill
                    priority={priority}
                    sizes={`(min-width: 961px) ${Math.round(frameWidth.desktop * share * 1.2)}px, ${Math.round(frameWidth.mobile * share * 1.2)}vw`}
                    className={s.screen}
                  />
                </DeviceFrame>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function place({ x, y, w, tilt = [0, 0, 0], depth = 0, square = [x, y, w] }: Layer) {
  return {
    "--x": x,
    "--y": y,
    "--w": w,
    "--square-x": square[0],
    "--square-y": square[1],
    "--square-w": square[2],
    "--rx": `${tilt[0]}deg`,
    "--ry": `${tilt[1]}deg`,
    "--rz": `${tilt[2]}deg`,
    "--depth": depth,
  } as CSSProperties;
}

function DeviceFrame({
  kind,
  plain,
  ratio,
  children,
}: {
  kind: Device["kind"];
  plain?: boolean;
  ratio?: number;
  children: ReactNode;
}) {
  const screen = ratio ? { aspectRatio: ratio } : undefined;
  if (kind === "card") {
    return (
      <div className={s.card} style={screen}>
        {children}
      </div>
    );
  }
  if (kind === "phone") {
    return (
      <div className={s.phone}>
        <div className={s.phoneScreen} style={screen}>
          {children}
          {!plain && <i className={s.island} />}
        </div>
      </div>
    );
  }
  return (
    <div className={s.browser}>
      <div className={s.bar}>
        <i />
        <i />
        <i />
        <span />
      </div>
      <div className={s.browserScreen} style={screen}>{children}</div>
    </div>
  );
}

/** Small props that name the one thing the product is about. */
function StickerArt({ sticker }: { sticker: Sticker["sticker"] }) {
  switch (sticker) {
    case "ticket":
      return (
        <div className={s.ticket}>
          <b>ADMIT ONE</b>
          <span>A · 12</span>
          <Bars />
        </div>
      );
    case "accuracy":
      return (
        <div className={s.accuracy}>
          <b>98.29%</b>
          <svg viewBox="0 0 100 8">
            <path d="M0 4h100" />
            <path d="M0 4h98.290" />
          </svg>
        </div>
      );
    case "sos":
      return (
        <div className={s.sos}>
          <b>SOS</b>
        </div>
      );
    case "pin":
      return (
        <svg className={s.pin} viewBox="0 0 110 140">
          <path d="M55 136C22 98 6 78 6 54a49 49 0 0 1 98 0c0 24-16 44-49 82Z" />
          <circle cx="55" cy="54" r="20" />
        </svg>
      );
    case "clock":
      return (
        <svg className={s.clock} viewBox="0 0 150 150">
          <circle cx="75" cy="75" r="68" />
          <path d="M75 75 38 57M75 75l-12-46" />
          <circle cx="75" cy="75" r="7" />
        </svg>
      );
    case "download":
      return (
        <div className={s.download}>
          <svg viewBox="0 0 24 24">
            <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />
          </svg>
        </div>
      );
    case "bottle":
      return (
        <svg className={s.bottle} viewBox="0 0 120 180">
          <rect x="42" y="4" width="36" height="40" rx="6" />
          <path d="M50 44h20v14H50z" />
          <rect x="10" y="56" width="100" height="118" rx="16" />
          <path d="M10 108h100v50a16 16 0 0 1-16 16H26a16 16 0 0 1-16-16z" />
          <rect x="34" y="96" width="52" height="42" rx="3" />
        </svg>
      );
    case "qr":
      return (
        <div className={s.qr}>
          <svg viewBox="0 0 11 11">
            <path d={QR} />
          </svg>
        </div>
      );
  }
}

function Bars() {
  return (
    <svg viewBox="0 0 40 60" preserveAspectRatio="none">
      <path d="M0 3h40M0 9h40M0 13h40M0 21h40M0 27h40M0 31h40M0 38h40M0 46h40M0 50h40M0 57h40" />
    </svg>
  );
}

/** A made-up code: three finder squares and some noise. Not scannable. */
const QR = [
  "M0 0h4v4H0zM1 1v2h2V1zM7 0h4v4H7zM8 1v2h2V1zM0 7h4v4H0zM1 8v2h2V8z",
  "M5 0h1v2H5zM5 3h1v1H5zM0 5h2v1H0zM3 5h3v1H3zM7 5h1v1H7zM9 5h2v1H9z",
  "M5 7h1v2H5zM7 7h1v1H7zM9 7h1v2H9zM7 9h1v2H7zM5 10h1v1H5zM9 10h2v1H9z",
].join("");
