# Working on mstrak.online

## Scope and review

1. Agree on the milestone, permitted files and acceptance checks with the owner.
   Check the branch, HEAD, diff and untracked paths. Preserve existing work
   and resolve any scope conflict before editing.
2. Use one dedicated local branch per implementation milestone. Keep the diff
   focused. Report unrelated defects for separate review.
3. Validate the change and present the full diff, including new files.
   Leave changes unstaged for review unless the owner authorizes staging.
4. Wait for separate, explicit owner approval for each commit, merge, push and
   deployment. An approval for one action does not authorize the next.

## Project conventions

- Use npm and the committed lockfile. See `README.md` for setup and commands.
  Keep dependencies and build settings stable unless the scope requires a change.
- This is a React single page built by Vite with JavaScript, JSX and ES modules.
  `index.html` provides the root. `src/main.jsx` mounts `App` in Strict Mode.
- `src/App.jsx` composes Hero, Projects, SkillsAndCertifications and Contact
  from `src/sections/`. Their content lives in `src/data/profile.js`,
  `src/data/projects.js` and `src/data/skills.js`. Contact holds its inline SVGs.
- `src/components/ProjectCard.jsx` uses local state for each disclosure.
  Preserve independent project toggles, existing behavior and content order unless an approved milestone explicitly changes them.
- Use native CSS in `src/index.css`. Reuse its color variables, Grid and
  Flexbox conventions. Follow the surrounding JSX and CSS formatting.
- Keep images in `public/` and `public/thumbs/`. Use `import.meta.env.BASE_URL`
  for public image paths in JSX. Vite copies `public/CNAME` into the build.
  Keep generated `dist/` and installed `node_modules/` out of version control.

## Content and privacy

Verify professional claims, dates, roles, project status and outcomes against
owner-approved sources. Distinguish individual contributions from team work.
Ask before publishing an uncertain claim or describing a project as ongoing.
Keep confidential and unapproved material out of source, assets, documentation
and generated output. Review public files and visible screenshot details too.

## Checks and handoff

- Run `npm run validate` and `npm run check:cname` on a fresh build. Use a
  disposable copy if the existing output must be preserved. Use
  `npm run predeploy` to exercise both checks without publishing.
- For interface changes, compare the production preview with the approved
  baseline. Check narrow phones down to 320 CSS pixels, tablet and desktop,
  including both sides of the 768px breakpoint. Check zoom, wrapping,
  horizontal scrolling, image loading and console errors.
- Verify heading structure, alternative text, contrast, visible focus and
  keyboard order. Exercise every project disclosure with Enter and Space. Check
  `aria-expanded`, focus retention and simultaneous expansion. Respect reduced
  motion preferences and check touch targets and links.
- For asset or rendering changes, compare bundle and image sizes, loading
  behavior and layout shifts under equivalent conditions.
- Hand off the branch, HEAD, changed files, diff, checks and results, known
  issues, limitations and pending approvals. State any checks left unrun.
