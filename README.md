# Wedding Invitation — Simple (Father's Invitation)

A simple, traditional single-page wedding invitation, written from the groom's
father's perspective. Built with React + Vite, hosted free on GitHub Pages.

## Updating the details

**All content lives in one file: `src/data/wedding.js`.**
Names, dates, times, venues, family details, the RSVP WhatsApp number and the
contact phone are all there. No component code needs to change.

Anything written in `[square brackets]` is a placeholder and appears highlighted
on the site until replaced. Still to fill in:

- `host.phone` — father's phone number (adds a "Call" button in RSVP)
- `rsvp.whatsappNumber` — number that receives RSVPs, digits only with country
  code, e.g. `919876543210` (until set, WhatsApp asks the guest whom to send to)
- `venues.*.address` — full street addresses of both venues
- `siteUrl` — optional; the final website address for the share message

## Run locally

```
npm install
npm run dev
```

## Publish on GitHub Pages (free)

1. Create a new **public** repository on GitHub named `wedding-invitation-simple`
   (if you use another name, change `base` in `vite.config.js` to match).
2. In this folder:
   ```
   git init
   git add .
   git commit -m "Wedding invitation website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/wedding-invitation-simple.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and deploys on every push
   to `main`. The site will be at
   `https://<your-username>.github.io/wedding-invitation-simple/`.

## RSVP storage

RSVPs are sent to WhatsApp — no backend, no cost. If you later want responses
collected in a spreadsheet, free options are a Google Form (link from the RSVP
section) or a Google Sheet with a Google Apps Script web endpoint.
