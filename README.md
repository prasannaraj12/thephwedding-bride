# Harshini & Prithvi Raj — Bride's Side Invitation

This is the **bride's side** version of the wedding invitation, built from the groom-side
site (prithvilabs/thephwedding) and deployed separately. Differences from the groom side:

- The groom's family invitation panel ("A Note from Our Family") is removed.
- Special Days lists only 27 January (Pre-Wedding Reception) and 28 January (Wedding Ceremony).
- There is no RSVP section, RSVP form, or RSVP navigation link.
- `vite.config.js` uses a relative base (`./`), so `dist/` can be hosted at any URL or repository name.

Build: `npm ci && npm run build`, then publish the `dist/` folder.
The GitHub Pages workflow in `.github/workflows/deploy.yml` works unchanged in a new repository.

---

# Prithvi Raj & Harshini — Wedding Invitation

A royal, cinematic, luxury South Indian wedding invitation web experience for **Prithvi Raj & Harshini**.

## ✨ Features
- **Cinematic Opening Video**: Fullscreen intro with tap-to-open and sound toggle.
- **Scratch Card**: Interactive canvas reveal for wedding details.
- **Live Countdown Timer**: Real-time ticker to the auspicious celebration.
- **Lineage & Families**: Editorial family introduction with official wedding emblem.
- **Our Story**: Interactive flight journey from Chennai to Boston.
- **Schedule of Events**: Compact vertical timeline for all wedding ceremonies.
- **RSVP Card**: Instant WhatsApp confirmation & guest registration.
- **Ambient Nadaswaram Controller**: Floating audio playback.

## 🛠️ Built With
- **React 19**
- **Vite**
- **Framer Motion**
- **Lucide Icons**
- **Vanilla CSS**

## 🚀 Running Locally
```bash
npm install
npm run dev
```

## 📦 Production Build
```bash
npm run build
```
