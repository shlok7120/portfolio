# Shlok Patel, portfolio

My portfolio. A claim about a project opens the real code or result behind it, linked to the
same lines on GitHub.

Built with Next.js, TypeScript and Tailwind CSS.

## What's on the page

- **Opening screen:** a cut-out portrait with my name set behind and in front of it, and four
  projects wired around it. The layers shift with the mouse.
- **Selected work:** large project panels that stack as you scroll.
- **Verify it:** claims on one side, the source excerpt on the other, each pinned to a commit.
- **Project pages:** the problem, what was built, measurements, what broke and the limits. Four
  have a demo. The Fleet rules and TimeWeave solvers really run in the browser in simplified form,
  and the SatQuery and Case 43 demos are labelled replays.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Edit the content

| To change | Edit |
|---|---|
| Name, links and about text | `content/profile.ts` |
| A project | `content/projects/` |
| Claims and their source excerpts | `content/evidence.ts` |
| Skills | `content/skills.ts` |

When you change a claim's excerpt, update its file path, line numbers, commit and link together,
and keep the claim no stronger than the code shown.

## Environment variables

Optional. Set `NEXT_PUBLIC_SITE_URL` to the public address so link previews and the sitemap are
correct. See `.env.example`.

## Earlier design

The first version was an F1-themed lap around Monaco. It's on the
[`portfolio-site`](https://github.com/shlok7120/portfolio/tree/portfolio-site) branch.
