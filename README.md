# jeffreystudios

My portfolio: web and mobile projects hung on a 3D clothesline, with a dashboard that shows real GitHub and Spotify data. In English and Indonesian.

**[itsjieffrey.vercel.app](https://itsjieffrey.vercel.app)**

![The Line: project prints hanging on a 3D clothesline](docs/images/the-line.webp)

| Now | Work |
|---|---|
| ![Dashboard with GitHub contributions, languages and Spotify](docs/images/now.webp) | ![Project cards in a hierarchical grid](docs/images/work.webp) |

## What's inside

Every section is laid out on its own named grid. Press **GRID** on the site to see them.

| # | Section | Grid | What it shows |
|---|---|---|---|
| 01 | The Line | Spatial | Prints on a CSS 3D clothesline that sway as you scroll |
| 02 | Now | Modular | GitHub stats, what I'm listening to and what I'm building |
| 03 | Work | Hierarchical | Six projects, each with a case study at `/work/[slug]` |
| 04 | About | Baseline + column | Who I am |
| 05 | Roles | Manuscript | Where I've worked |
| 06 | Stack | Radial | The tools I use, in orbit |
| 07 | Cabinet | Diagonal | Certificates and achievements, at `/achievements/[slug]` |
| 08 | Contact | Axial | How to reach me |

It also has a light and a dark theme, and a calm version without the 3D scene or loader for people who prefer reduced motion.

## Built with

- **Next.js 16**, React 19 and TypeScript
- **Tailwind CSS 4** with design tokens
- **GSAP**, Motion and Lenis for the animation
- **bklit** for the charts
- **next-intl** for the two languages
- Zustand for the small bits of shared state

## Run it

You need [Bun](https://bun.sh).

```bash
git clone https://github.com/jieffrey/Jeffrey.git
cd Jeffrey
bun install
bun dev
```

Then open [localhost:3000](http://localhost:3000). It works without any configuration; the Spotify tile just stays empty.

### Environment variables

Copy `.env.example` to `.env`. All of them are optional locally.

| Variable | What it does |
|---|---|
| `DOMAIN` | Public URL of the site, used in the metadata. On Vercel it falls back to the project's production domain. |
| `DISCORD_USER_ID` | Shows what Discord says I'm listening to on Spotify |
| `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET` | From your app in the [Spotify dashboard](https://developer.spotify.com/dashboard) |
| `SPOTIFY_REFRESH_TOKEN` | Written by `bun run spotify:connect` |
| `GITHUB_TOKEN` | Raises the GitHub rate limit. Needs no scopes. |

### Connect Spotify

**With a free account**, through Discord and [Lanyard](https://github.com/Phineas/lanyard):

1. Connect Spotify in Discord (Settings → Connections) and show it as your status.
2. Join the [Lanyard server](https://discord.gg/UrXF2cfJ7F).
3. Set `DISCORD_USER_ID` to your Discord user ID.

The tile shows the current track while Discord is open.

**With Premium**, straight from Spotify. This also shows the last track played:

1. Create an app in the Spotify dashboard with the redirect URI `http://127.0.0.1:8888/callback`.
2. Put the client ID and secret in `.env`.
3. Run `bun run spotify:connect`, open the link it prints and allow access.
4. Add the same three variables to your hosting provider.

The refresh token expires after six months. When the tile goes quiet, repeat steps 3 and 4.

## Scripts

| Command | What it does |
|---|---|
| `bun dev` | Development server |
| `bun run build` | Production build |
| `bun run check` | Translation keys, types and lint. Run it before a commit. |
| `bun run spotify:connect` | Gets a Spotify refresh token |

## Where things are

```
app/            Routes: home, /work/[slug], /achievements/[slug], /api/now-playing
modules/        One folder per section of the home page
common/         Shared parts: HUD, detail pages, providers, stores
components/     bklit charts
hooks/          Scroll, 3D scene and media query hooks
lib/data/       All content: projects, roles, achievements, stack
messages/       Interface text in English and Indonesian
```

To change what the site says, edit `lib/data/`. A project looks like this:

- Add an entry to `lib/data/projects.ts`. Its position decides the size of its card.
- Put screenshots in `public/images/projects/<slug>/` and list them in `screenshots`.
- The device mockups in Work and on the case-study pages are scenes in `modules/work/components/ProjectMockup.tsx`. A new project needs one there: pick the screens, place them, add a sticker.
- Add a 1200 × 630 link preview at `public/images/og/<slug>.jpg`.
- Write every text in both `en` and `id`; the type check fails if one is missing.

Colors, type, grids and motion rules are in [DESIGN.md](DESIGN.md).

## Where the numbers come from

GitHub data comes from public endpoints and refreshes every hour (languages once a day). If GitHub can't be reached, the site shows the last saved snapshot with its date. Spotify is checked every 30 seconds while the dashboard is on screen.

## Credits

Fonts: Bricolage Grotesque, Instrument Serif and JetBrains Mono, all under the SIL Open Font License. Charts are based on [bklit](https://bklit.com).
