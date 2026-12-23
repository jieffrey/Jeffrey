import "server-only";

/**
 * Spotify data for the Now dashboard. Served by /api/now-playing, which the
 * tile polls. There are two sources:
 *
 * - Discord, through Lanyard (DISCORD_USER_ID). Works with a free Spotify
 *   account, but only knows the current track, and only while Discord is open.
 * - The Spotify Web API (SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET and
 *   SPOTIFY_REFRESH_TOKEN). Also knows the last track, but since March 2026 the
 *   owner of the app needs Premium. Run `bun run spotify:connect` to get the
 *   token, and again after six months, when it expires.
 *
 * Discord is asked first; the Web API fills in when it has nothing.
 */

export interface SpotifyTrack {
  title: string;
  artist: string;
  albumArtUrl: string | null;
  /** Link to the track on Spotify. */
  url: string | null;
  durationMs: number;
}

export interface SpotifyNowPlaying {
  isPlaying: boolean;
  /** Playback position when the data was fetched. */
  progressMs: number;
  /** Null when Spotify isn't connected or has nothing to show. */
  track: SpotifyTrack | null;
}

interface ApiTrack {
  type?: string;
  name: string;
  artists: { name: string }[];
  album: { images: { url: string; width: number | null }[] };
  external_urls: { spotify?: string };
  duration_ms: number;
}

const NOTHING: SpotifyNowPlaying = { isPlaying: false, progressMs: 0, track: null };
/** Refresh the access token this long before it runs out. */
const TOKEN_MARGIN_MS = 60_000;
/** Album art is drawn at 56px; pick the smallest image that stays sharp. */
const MIN_ART_WIDTH = 112;

let cachedToken: { value: string; expiresAt: number } | null = null;

async function getAccessToken(): Promise<string | null> {
  const {
    SPOTIFY_CLIENT_ID: id,
    SPOTIFY_CLIENT_SECRET: secret,
    SPOTIFY_REFRESH_TOKEN: refreshToken,
  } = process.env;
  if (!id || !secret || !refreshToken) return null;
  if (cachedToken && cachedToken.expiresAt > Date.now()) return cachedToken.value;

  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    cache: "no-store",
    headers: {
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refreshToken,
    }),
  });
  if (!response.ok) {
    throw new Error(`token refresh failed: ${response.status} ${await response.text()}`);
  }
  const token: { access_token: string; expires_in: number } = await response.json();
  cachedToken = {
    value: token.access_token,
    expiresAt: Date.now() + token.expires_in * 1000 - TOKEN_MARGIN_MS,
  };
  return cachedToken.value;
}

/** GET on the player API. Null when Spotify answers 204 (nothing playing). */
async function player<T>(path: string, token: string): Promise<T | null> {
  const response = await fetch(`https://api.spotify.com/v1/me/player/${path}`, {
    cache: "no-store",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (response.status === 204) return null;
  if (!response.ok) throw new Error(`${path}: ${response.status}`);
  return response.json();
}

function toTrack(track: ApiTrack): SpotifyTrack {
  // Largest first, as Spotify sends them.
  const art = track.album.images.findLast((image) => (image.width ?? 0) >= MIN_ART_WIDTH);
  return {
    title: track.name,
    artist: track.artists.map((artist) => artist.name).join(", "),
    albumArtUrl: (art ?? track.album.images[0])?.url ?? null,
    url: track.external_urls.spotify ?? null,
    durationMs: track.duration_ms,
  };
}

/** What Discord shows as "Listening to Spotify". See github.com/Phineas/lanyard. */
interface LanyardPresence {
  spotify: {
    /** Null for local files. */
    track_id: string | null;
    song: string;
    /** Several artists are separated by "; ". */
    artist: string;
    album_art_url: string | null;
    /** Start and end of the track, in Unix ms. */
    timestamps: { start: number; end: number };
  } | null;
}

async function fromDiscord(): Promise<SpotifyNowPlaying> {
  const id = process.env.DISCORD_USER_ID;
  if (!id) return NOTHING;
  const response = await fetch(`https://api.lanyard.rest/v1/users/${id}`, {
    cache: "no-store",
  });
  // 404 means the account hasn't joined the Lanyard server.
  if (!response.ok) throw new Error(`lanyard: ${response.status}`);
  const { data }: { data: LanyardPresence } = await response.json();
  if (!data.spotify) return NOTHING;

  const { track_id: trackId, song, artist, album_art_url, timestamps } = data.spotify;
  return {
    isPlaying: true,
    progressMs: Math.max(0, Date.now() - timestamps.start),
    track: {
      title: song,
      artist: artist.replaceAll("; ", ", "),
      albumArtUrl: album_art_url,
      url: trackId && `https://open.spotify.com/track/${trackId}`,
      durationMs: timestamps.end - timestamps.start,
    },
  };
}

async function fromWebApi(): Promise<SpotifyNowPlaying> {
  const token = await getAccessToken();
  if (!token) return NOTHING;

  const current = await player<{
    is_playing: boolean;
    progress_ms: number | null;
    item: ApiTrack | null;
  }>("currently-playing", token);
  // Podcast episodes and ads have no artist or album; skip them.
  if (current?.item?.type === "track") {
    return {
      isPlaying: current.is_playing,
      progressMs: current.progress_ms ?? 0,
      track: toTrack(current.item),
    };
  }

  const recent = await player<{ items: { track: ApiTrack }[] }>(
    "recently-played?limit=1",
    token,
  );
  const last = recent?.items[0]?.track;
  return last ? { ...NOTHING, track: toTrack(last) } : NOTHING;
}

/** The single entry point /api/now-playing uses. Never throws. */
export async function getSpotify(): Promise<SpotifyNowPlaying> {
  for (const source of [fromDiscord, fromWebApi]) {
    try {
      const playing = await source();
      if (playing.track) return playing;
    } catch (error) {
      console.warn("[spotify]", error);
    }
  }
  return NOTHING;
}
