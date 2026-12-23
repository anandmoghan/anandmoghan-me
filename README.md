# anandmoghan.me

Source of [anandmoghan.me](https://anandmoghan.me), my personal site and blog.

It is a static Next.js export with posts written by hand in HTML. Shared styles, fonts and components come from [global-design](https://github.com/anandmoghan/global-design). Comments and accounts use Firebase from the browser.

## Run it

Copy `.env.example` to `.env.local` and fill in a Firebase web config. The browser code needs it for sessions, comments and view counts.

```bash
npm install
npm run dev
npm run build
npm run typecheck && npm run lint && npm test
```

## Layout

| Path | What |
|---|---|
| `app/` | Routes |
| `components/`, `lib/` | UI by area, and the post renderer, Firebase and media code |
| `content/posts/` | One folder per post: `post.json` and numbered HTML sections |
| `content/fragments/` | Blocks shared between posts |
| `scripts/`, `tests/` | Build step, media upload, favicons, and the tests |

The post model, writing guide and security notes are in [CLAUDE.md](CLAUDE.md).

## Licence

MIT, see [LICENSE](LICENSE).
