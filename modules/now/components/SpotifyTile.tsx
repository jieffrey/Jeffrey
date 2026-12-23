"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useFormatter, useTranslations } from "next-intl";
import type { SpotifyNowPlaying, SpotifyTrack } from "@/lib/data/spotify";
import { usePrefersReducedMotion } from "@/hooks/use-media-query";
import s from "../now.module.css";
import Tile, { TileLabel } from "./Tile";

const POLL_MS = 30_000;

/** Asks /api/now-playing while the dashboard is near and the tab is visible. */
function useNowPlaying(enabled: boolean) {
  const [data, setData] = useState<SpotifyNowPlaying | null>(null);

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    const load = async () => {
      if (document.hidden) return;
      try {
        const response = await fetch("/api/now-playing");
        if (!response.ok) return;
        const next: SpotifyNowPlaying = await response.json();
        if (!cancelled) setData(next);
      } catch {
        // Offline: keep showing the last answer.
      }
    };
    load();
    const timer = setInterval(load, POLL_MS);
    document.addEventListener("visibilitychange", load);
    return () => {
      cancelled = true;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", load);
    };
  }, [enabled]);

  return data;
}

/**
 * Spotify tile: what is playing now with a live timer, or the last track
 * played. The vinyl only spins while something is actually playing.
 */
export default function SpotifyTile({ enabled }: { enabled: boolean }) {
  const t = useTranslations("now.spotify");
  const data = useNowPlaying(enabled);

  if (!data?.track) {
    return (
      <Tile span="4x3">
        <TileLabel>{t("label")}</TileLabel>
        <div className={s.vinyl} data-playing={false} aria-hidden />
        <p className="mt-auto text-center text-sm text-dim">
          {data ? t("nothing") : t("loading")}
        </p>
      </Tile>
    );
  }

  const { track, isPlaying, progressMs } = data;
  return (
    <Tile span="4x3" className="overflow-hidden">
      <div className="flex items-center gap-2">
        <span className={s.eq} data-playing={isPlaying} hidden={!isPlaying} aria-hidden>
          <i />
          <i />
          <i />
          <i />
        </span>
        <TileLabel>{isPlaying ? t("label") : t("last")}</TileLabel>
        <span className="ml-auto font-mono text-[11px] text-dim">Spotify</span>
      </div>
      <div className={s.vinyl} data-playing={isPlaying} aria-hidden />
      <a
        href={track.url ?? undefined}
        target="_blank"
        rel="noreferrer"
        className="mt-auto flex min-w-0 items-center gap-3"
      >
        {track.albumArtUrl && (
          <Image
            src={track.albumArtUrl}
            alt=""
            width={56}
            height={56}
            unoptimized
            className="size-14 shrink-0 rounded"
          />
        )}
        <span className="min-w-0">
          <b className="block truncate text-lg leading-tight font-extrabold tracking-[-0.02em]">
            {track.title}
          </b>
          <span className="block truncate text-sm text-dim">{track.artist}</span>
        </span>
      </a>
      {isPlaying && (
        // Every poll restarts the timer from Spotify's own position.
        <Progress key={`${track.url}-${progressMs}`} track={track} startMs={progressMs} />
      )}
    </Tile>
  );
}

function Progress({ track, startMs }: { track: SpotifyTrack; startMs: number }) {
  const t = useTranslations("now.spotify");
  const format = useFormatter();
  const reducedMotion = usePrefersReducedMotion();
  const duration = Math.max(1, Math.round(track.durationMs / 1000));
  const [position, setPosition] = useState(() =>
    Math.min(duration, Math.round(startMs / 1000)),
  );

  useEffect(() => {
    if (reducedMotion) return;
    const timer = setInterval(
      () => setPosition((current) => Math.min(duration, current + 1)),
      1000,
    );
    return () => clearInterval(timer);
  }, [duration, reducedMotion]);

  const clock = (seconds: number) =>
    `${format.number(Math.floor(seconds / 60))}:${format.number(seconds % 60, {
      minimumIntegerDigits: 2,
    })}`;

  return (
    <div className="flex flex-col gap-1.5">
      <div
        role="progressbar"
        aria-label={t("progress")}
        aria-valuemin={0}
        aria-valuemax={duration}
        aria-valuenow={position}
        aria-valuetext={`${clock(position)} / ${clock(duration)}`}
        className="h-1 overflow-hidden rounded-full bg-edge"
      >
        <span
          className="block h-full origin-left rounded-full bg-orange"
          style={{ transform: `scaleX(${position / duration})` }}
        />
      </div>
      <div className="flex justify-between font-mono text-[11px] text-dim tabular-nums">
        <span>{clock(position)}</span>
        <span>{clock(duration)}</span>
      </div>
    </div>
  );
}
