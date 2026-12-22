# Portfolio content management

The public portfolio reads its projects from `content/portfolio.json`. The owner-facing studio at `/admin/` updates that file and uploads cover images to `assets/uploads/` through GitHub's repository-contents API.

## First-time setup

1. Publish this repository to GitHub Pages from the `main` branch.
2. Open `https://imedisa.github.io/admin/`.
3. Use the **Create limited token** link in the studio.
4. Configure the fine-grained token as follows:
   - Resource owner: `imedisa`
   - Repository access: **Only select repositories** → `imedisa.github.io`
   - Repository permissions: **Contents → Read and write**
   - Expiration: use a short expiration period and renew when needed
5. Paste the token into the studio and select **Connect to GitHub**.

The token is stored only in `sessionStorage` for the current browser tab. It is never committed, placed in the page URL, or sent anywhere except `api.github.com`. Select **Disconnect and clear token** or close the tab when finished.

## Publishing content

- Every project uses the same card and editor. Enter any external project URL (Figma, Framer, website or case study). Optional challenge, approach and outcome fields enable an internal case-study view.
- Uploaded images must be PNG, JPG, WEBP, or GIF and no larger than 5 MB.
- Each publish creates a Git commit on `main`. GitHub Pages normally reflects the update shortly afterward.
- Removing an entry updates the content file but intentionally keeps its uploaded cover image to avoid accidental data loss.

## Contact form activation

The contact form uses FormSubmit and delivers messages to `medisayep@gmail.com`.

On the first real submission after deployment, FormSubmit sends an activation email to that address. Open the email and approve the form once. After approval, visitor messages are forwarded to the inbox and successful submissions return to `thanks.html`.

The form includes a honeypot field and does not expose a server credential in the repository.

## Manual editing fallback

If the studio cannot be used, edit `content/portfolio.json` directly and place any cover files in `assets/uploads/`. Use ISO timestamps for `publishedAt`, and keep every `id` unique.
