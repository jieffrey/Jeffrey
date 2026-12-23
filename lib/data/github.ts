import "server-only";
import snapshot from "./github-snapshot.json";

/**
 * GitHub data for the Now dashboard, from public endpoints. No token needed;
 * GITHUB_TOKEN is optional and only raises the REST rate limit.
 *
 * Every response is cached by Next (hourly, languages daily), so the page
 * stays static and revalidates in the background. When GitHub can't be
 * reached, the last committed snapshot is shown with its own date.
 */

const LOGIN = "jieffrey";
const DISPLAY_NAME = "Jeffrey";
const HOUR = 3600;
const DAY = 24 * HOUR;
/** Weeks shown in the weekly chart. */
const WEEKLY_WINDOW = 26;
/** Languages listed by name; the rest is summed up as "Other". */
const TOP_LANGUAGES = 4;
/** Notebooks are JSON with embedded images, which drowns out real code. */
const IGNORED_LANGUAGES = new Set(["Jupyter Notebook"]);

export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export interface ContributionDay {
  /** ISO date, yyyy-mm-dd. */
  date: string;
  count: number;
  level: ContributionLevel;
}

export interface GithubProfile {
  name: string;
  /** GitHub handle without the @. */
  login: string;
  avatarUrl: string | null;
  repos: number;
  mergedPrs: number;
  followers: number;
}

export interface WeeklyContributions {
  /** ISO date of the first day of the week. */
  weekStart: string;
  count: number;
}

export interface LanguageShare {
  name: string;
  /** Share of code, 0–100. */
  percent: number;
}

export interface GithubData {
  /** ISO date the numbers are from. */
  updatedAt: string;
  profile: GithubProfile;
  contributions: {
    /** Total in the last year. */
    total: number;
    /** Longest run of days with a contribution, within the last year. */
    longestStreak: number;
    /** Oldest week first; each week runs Sunday to Saturday. */
    weeks: ContributionDay[][];
  };
  /** Last 26 weeks, oldest first. */
  weekly: WeeklyContributions[];
  /** Second half of `weekly` versus the first half, in percent. */
  weeklyDelta: number;
  languages: LanguageShare[];
  /** Contributions per weekday, Monday first (7 values). */
  weekdays: number[];
}

/** What is fetched (and stored in the snapshot) before anything is derived. */
interface GithubSource {
  updatedAt: string;
  profile: GithubProfile;
  days: ContributionDay[];
  /** Bytes of code per language, all public repositories together. */
  languageBytes: Record<string, number>;
}

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

async function request(url: string, revalidate: number, headers?: HeadersInit) {
  const response = await fetch(url, { headers, next: { revalidate } });
  if (!response.ok) throw new Error(`${response.status} from ${url}`);
  return response;
}

async function api<T>(path: string, revalidate: number): Promise<T> {
  const token = process.env.GITHUB_TOKEN;
  const response = await request(`https://api.github.com${path}`, revalidate, {
    Accept: "application/vnd.github+json",
    ...(token && { Authorization: `Bearer ${token}` }),
  });
  return response.json();
}

/** Reads the calendar markup GitHub renders on every public profile. */
export function parseCalendar(html: string): ContributionDay[] {
  const counts = new Map<string, number>();
  for (const [, id, text] of html.matchAll(
    /<tool-tip[^>]*\sfor="([^"]+)"[^>]*>([^<]*)</g,
  )) {
    // "17 contributions on May 10th." or "No contributions on May 11th."
    counts.set(id, Number.parseInt(text.replaceAll(",", ""), 10) || 0);
  }

  const days: ContributionDay[] = [];
  for (const [cell] of html.matchAll(/<td[^>]*ContributionCalendar-day[^>]*>/g)) {
    const date = /data-date="(\d{4}-\d{2}-\d{2})"/.exec(cell)?.[1];
    const id = /\sid="([^"]+)"/.exec(cell)?.[1];
    const level = Number(/data-level="([0-4])"/.exec(cell)?.[1] ?? 0);
    const count = id === undefined ? undefined : counts.get(id);
    if (!date || count === undefined) continue;
    days.push({ date, count, level: level as ContributionLevel });
  }
  // A year has at least 52 full weeks. Fewer days means the markup changed.
  if (days.length < 364) throw new Error(`only ${days.length} calendar days found`);
  return days.sort((a, b) => a.date.localeCompare(b.date));
}

async function fetchGithub(): Promise<GithubSource> {
  const [calendar, user, repos, prs] = await Promise.all([
    request(`https://github.com/users/${LOGIN}/contributions`, HOUR).then((r) => r.text()),
    api<{ avatar_url: string; public_repos: number; followers: number }>(
      `/users/${LOGIN}`,
      HOUR,
    ),
    api<{ name: string; fork: boolean }[]>(`/users/${LOGIN}/repos?per_page=100`, DAY),
    api<{ total_count: number }>(
      `/search/issues?q=author:${LOGIN}+type:pr+is:merged&per_page=1`,
      HOUR,
    ),
  ]);
  const perRepo = await Promise.all(
    repos
      .filter((repo) => !repo.fork)
      .map((repo) =>
        api<Record<string, number>>(`/repos/${LOGIN}/${repo.name}/languages`, DAY),
      ),
  );
  const languageBytes: Record<string, number> = {};
  for (const [name, bytes] of perRepo.flatMap((repo) => Object.entries(repo))) {
    languageBytes[name] = (languageBytes[name] ?? 0) + bytes;
  }

  const days = parseCalendar(calendar);
  return {
    updatedAt: days[days.length - 1].date,
    profile: {
      name: DISPLAY_NAME,
      login: LOGIN,
      avatarUrl: user.avatar_url,
      repos: user.public_repos,
      mergedPrs: prs.total_count,
      followers: user.followers,
    },
    days,
    languageBytes,
  };
}

function toLanguages(bytes: Record<string, number>): LanguageShare[] {
  const entries = Object.entries(bytes)
    .filter(([name]) => !IGNORED_LANGUAGES.has(name))
    .sort((a, b) => b[1] - a[1]);
  const total = sum(entries.map(([, value]) => value));
  const top = entries
    .slice(0, TOP_LANGUAGES)
    .map(([name, value]) => ({ name, percent: (value / total) * 100 }));
  const rest = 100 - sum(top.map((language) => language.percent));
  return rest > 0.05 ? [...top, { name: "Other", percent: rest }] : top;
}

function toDashboard({ updatedAt, profile, days, languageBytes }: GithubSource): GithubData {
  const weeks: ContributionDay[][] = [];
  const weekdays = Array.from({ length: 7 }, () => 0);
  let run = 0;
  let longestStreak = 0;
  for (const day of days) {
    const weekday = new Date(`${day.date}T00:00:00Z`).getUTCDay();
    if (weekday === 0 || !weeks.length) weeks.push([]);
    weeks[weeks.length - 1].push(day);
    weekdays[(weekday + 6) % 7] += day.count;
    run = day.count ? run + 1 : 0;
    longestStreak = Math.max(longestStreak, run);
  }

  const weekly = weeks.slice(-WEEKLY_WINDOW).map((week) => ({
    weekStart: week[0].date,
    count: sum(week.map((day) => day.count)),
  }));
  const half = Math.floor(weekly.length / 2);
  const before = sum(weekly.slice(0, half).map((week) => week.count));
  const after = sum(weekly.slice(half).map((week) => week.count));

  return {
    updatedAt,
    profile,
    contributions: { total: sum(days.map((day) => day.count)), longestStreak, weeks },
    weekly,
    weeklyDelta: before ? Math.round(((after - before) / before) * 100) : 0,
    languages: toLanguages(languageBytes),
    weekdays,
  };
}

/** The single entry point the page uses. */
export async function getGithub(): Promise<GithubData> {
  try {
    return toDashboard(await fetchGithub());
  } catch (error) {
    console.warn("[github] showing the snapshot:", error);
    return toDashboard({
      ...snapshot,
      days: snapshot.days.map(([date, count, level]) => ({
        date: String(date),
        count: Number(count),
        level: Number(level) as ContributionLevel,
      })),
    });
  }
}
