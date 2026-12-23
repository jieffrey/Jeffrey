import "server-only";

/**
 * Spotify data for the Now dashboard: the current track, or the last one
 * played. Served by /api/now-playing, which the tile polls.
 *
 * Needs SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET and SPOTIFY_REFRESH_TOKEN.
 * Run `bun run spotify:connect` to get the last one; Spotify makes refresh
 * tokens expire after six months, so run it again when the tile goes quiet.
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

/** The single entry point /api/now-playing uses. Never throws. */
export async function getSpotify(): Promise<SpotifyNowPlaying> {
  try {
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
  } catch (error) {
    console.warn("[spotify]", error);
    return NOTHING;
  }
}
