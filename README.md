# mstrak.online

Miodrag Strak’s professional portfolio is a single React page built with Vite,
JavaScript/JSX and native CSS. It presents projects, skills, certifications
and contact links.

## Local development

Use Node.js 22.22.1 (pinned in `.nvmrc`) and npm 11.12.1, the tested versions.
In a fresh checkout, run `npm ci` from the repository root to install the
versions in `package-lock.json`. Start Vite with `npm run dev`.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check JavaScript and JSX with ESLint. |
| `npm run build` | Generate the production site in `dist/`, replacing previous output. |
| `npm run validate` | Run lint, then build if lint succeeds. |
| `npm run check:cname` | Check the existing `dist/CNAME` without rebuilding. |
| `npm run predeploy` | Run lint, build and check the domain without publishing. |
| `npm run preview -- --host 127.0.0.1` | Serve the current build on loopback. |

## Where to work

- `index.html` contains the document head and root. `src/main.jsx` mounts React.
- `src/App.jsx` composes four sections from `src/sections/` in page order.
  `Hero.jsx` and `Contact.jsx` read the profile and contact links from
  `src/data/profile.js`. Contact also holds the inline SVG icons.
- `src/sections/Projects.jsx` renders the ordered records in `src/data/projects.js`.
  Each `src/components/ProjectCard.jsx` controls its own expandable details.
- `src/sections/SkillsAndCertifications.jsx` reads the skill groups and
  certification list from `src/data/skills.js`.
- `src/index.css` holds the global styles, color variables and responsive rules.
- `public/profile.jpg` and `public/thumbs/` supply images. Vite copies the
  contents of `public/` to the root of `dist/`.

## Review workflow

Agree on scope and use a dedicated branch for each implementation milestone.
Run `npm run predeploy` and inspect the fresh preview on mobile and desktop.
Check keyboard navigation, project toggles, images, contact links and the
browser console. Share the complete diff and results for review. Wait for
separate explicit owner approval for each commit, merge, push and deployment.
See [AGENTS.md](AGENTS.md) for the full checklist.

## GitHub Pages release checklist

Vite uses base path `/`. The existing deploy script uses `gh-pages -d dist`
to publish the build to the `gh-pages` branch on `origin` by default.
The repository records the intended domain in `public/CNAME`. Live Pages
settings, DNS and HTTPS must be verified separately.

1. Confirm the approved revision and a clean working tree. Record the previous
   verified release revision and retain its artifact or checksums for recovery.
2. Run `npm run predeploy`. Inspect the preview and verify that `dist/CNAME`
   contains only `mstrak.online`, optionally followed by one LF or CRLF.
3. After explicit approvals for the publishing push and deployment, use
   `npm run deploy`. With npm lifecycle hooks enabled, it repeats the checks
   before publishing. A lint, build or domain failure stops the sequence.
   Direct publishing commands and disabled lifecycle hooks can bypass this
   safeguard. Keep hooks enabled and use the reviewed npm workflow.
4. Verify the live domain, HTTPS, images, project toggles and links. Record the
   deployed revision and verification results.

## Recovery

If a release fails verification, pause further publishing and identify the
previous verified revision. With explicit owner approval for recovery, rebuild
it in a separate clean checkout using its lockfile and tested runtime. Compare
the output with the saved release, check the domain and preview the site.
Older revisions may lack these npm checks. Verify lint, build and CNAME
individually in that case. Obtain separate approvals for the publishing push
and redeployment, then repeat the release checks and record the restored version.
