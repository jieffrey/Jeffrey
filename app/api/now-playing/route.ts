import { getSpotify } from "@/lib/data/spotify";

export const dynamic = "force-dynamic";

/**
 * Polled by the Spotify tile. The CDN keeps each answer for 15 seconds, so
 * Spotify sees the same few requests however many people have the page open.
 */
export async function GET() {
  return Response.json(await getSpotify(), {
    headers: { "Cache-Control": "public, s-maxage=15, stale-while-revalidate=15" },
  });
}
