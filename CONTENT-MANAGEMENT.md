# Portfolio content management

The public portfolio reads its work and case studies from `content/portfolio.json`. The owner-facing studio at `/admin/` updates that file and uploads cover images to `assets/uploads/` through GitHub's repository-contents API.

## First-time setup

1. Publish this repository to GitHub Pages from the `master` branch.
2. Open `https://imedisa.github.io/MyPortfolio/admin/`.
3. Use the **Create limited token** link in the studio.
4. Configure the fine-grained token as follows:
   - Resource owner: `imedisa`
   - Repository access: **Only select repositories** → `MyPortfolio`
   - Repository permissions: **Contents → Read and write**
   - Expiration: use a short expiration period and renew when needed
5. Paste the token into the studio and select **Connect to GitHub**.

The token is stored only in `sessionStorage` for the current browser tab. It is never committed, placed in the page URL, or sent anywhere except `api.github.com`. Select **Disconnect and clear token** or close the tab when finished.

## Publishing content

- **Selected work** creates a compact portfolio card with cover, link, tags, and publish time.
- **Case study** creates an expandable story with challenge, approach, outcome, role, and timeline. Clicking anywhere on its card opens the internal story. The separate external link opens the URL entered in the studio; if that field is empty, the external button is hidden.
- Uploaded images must be PNG, JPG, WEBP, or GIF and no larger than 5 MB.
- Each publish creates a Git commit on `master`. GitHub Pages normally reflects the update shortly afterward.
- Removing an entry updates the content file but intentionally keeps its uploaded cover image to avoid accidental data loss.

## Contact form activation

The contact form uses FormSubmit and delivers messages to `medisayep@gmail.com`.

On the first real submission after deployment, FormSubmit sends an activation email to that address. Open the email and approve the form once. After approval, visitor messages are forwarded to the inbox and successful submissions return to `thanks.html`.

The form includes a honeypot field and does not expose a server credential in the repository.

## Manual editing fallback

If the studio cannot be used, edit `content/portfolio.json` directly and place any cover files in `assets/uploads/`. Keep `kind` as either `work` or `case-study`, use ISO timestamps for `publishedAt`, and keep every `id` unique.
