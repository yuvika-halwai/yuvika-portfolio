# Deploying the portfolio to Vercel

The site is static HTML, CSS and JavaScript. The resume gate runs as three Vercel serverless functions in `api/`.
The resume PDF is never placed in the project files or the public site.

## 1. Create the project
1. Push this folder to a private Git repository.
2. In Vercel, import the repository. Framework preset: **Other**. No build command. Output directory: leave empty.

## 2. Configure environment variables
Set these in Project > Settings > Environment Variables (see `.env.example`):

| Name | Required | Value |
|---|---|---|
| `RESUME_SECRET` | yes | 32+ random characters, for example `openssl rand -base64 48` |
| `RESUME_PDF_URL` | yes | Non-public URL of the resume PDF in private storage |
| `RESUME_STORAGE_TOKEN` | only if storage needs it | Bearer token for that storage |

Redeploy after changing variables.

## 3. Store the resume privately
Upload the PDF to private storage (for example a private Vercel Blob, or a private bucket with a signed URL).
Put its non-public URL in `RESUME_PDF_URL`. **If the URL is public, anyone can download the file and this gate has no effect.**

## 4. Verify after deploying
1. Open the site and go to the Resume section. Hold the bar until it fills. The access link should appear.
2. Open the link. The PDF should display.
3. Open `/api/resume-file` directly without a token. It should return 403.
4. Confirm the PDF URL does not appear in the page source or in the browser's network responses before unlocking.

## Known limits
- The hold is a deterrent, not a vault. A determined person can script the requests.
- Download links last 60 seconds. Challenges last 10 minutes and are not single-use, because single-use tracking needs a database (for example Vercel KV). Add it if you need stricter limits.
- Optional: add a rate limit on `/api/resume-unlock` in the Vercel Firewall.
