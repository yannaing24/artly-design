# Deploy

Build first, then deploy `dist/` only (the built pages). Never deploy or publish without the designer's yes.

## Host

Ask the designer at set-up. **Vercel is recommended**, not GitHub Pages. Write the answer in `project.json` or the feature notes.

## Artly on Vercel

| Branch | Vercel project | Link |
|---|---|---|
| `main` | `artly-design` | https://artly-design.vercel.app |
| `preview` | `artly-design-uat` (the old review project, kept) | https://preview-artly-design.vercel.app (the old https://uat-artly-design.vercel.app still works) |

- Repo: https://github.com/yannaing24/artly-design (remote `origin`; the template is the remote `template`, never push there).
- No deploy on push: deploy by hand. Build the branch in a temporary folder (so the working folder stays on its branch), copy the files of `dist/` and a small `index.html` into a folder named like the Vercel project, and run `npx --yes vercel@latest deploy --prod --yes` in it.
- New feature work is checked on localhost first (`python3 serve.py`). Deploy a site only when the designer asks.

## Links on Vercel

- **One Vercel project for `main`** and **one for `preview`**, so reviewers can compare them.
- **Each new feature gets its own preview link.** Link names start with `preview`, so they are easy to spot, for example `preview-<project>-design.vercel.app`.
- Free links are public: anyone with the link can open them.

## Steps

1. Check out the branch, run `python3 build.py` (no warnings).
2. Deploy `dist/` to the right Vercel project.
3. **Open every link and check it** before you send it.
4. Send the link and write the review note (`docs/templates/PREVIEW-REVIEW.md`).

## Going back (rollback)

Every released version stays as a deployment, so it can be rolled back.

- In Vercel, open the project, then Deployments. Use **Instant Rollback** on the production deployment, or open an older deployment and choose **Promote to Production**.
- Also keep the git tag (`v0.2.0`) so the code can go back too.
