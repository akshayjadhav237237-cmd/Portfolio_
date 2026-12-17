# Akshay Jadhav — Portfolio Planet

**Copyright (c) 2026 Akshay Jadhav. All Rights Reserved.**  
**Author:** Akshay Jadhav (`akshayjadhav237237@gmail.com` · [@akshayjadhav237237-cmd](https://github.com/akshayjadhav237237-cmd))  
**Live Site:** https://akshay-planet.vercel.app

> **PROPRIETARY NOTICE — NO COPYING OR CLONING:**  
> This repository is **All Rights Reserved** and is published strictly for read-only portfolio inspection. You may **not** copy, clone for reuse, modify, rebrand, redistribute, or ask AI tools to replicate or adapt this codebase without explicit written permission from **Akshay Jadhav**. See [LICENSE](./LICENSE), [COPYRIGHT.md](./COPYRIGHT.md), and [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md).

A 3D portfolio: a little low-poly planet with a train that stops at each section, built with Vite, React, Three.js (React Three Fiber), GSAP and Zustand.

```
npm install
npm run dev     # http://localhost:5173
npm run build   # production build in dist/
```

## Editing your content

Almost everything you'd want to change is in **`src/content/content.js`**:

- `profile`: name, intro, bio, interests, photos.
- `jobs` (Experience stop) and `projects` (Projects stop). The first three jobs in `platformOrder` and the two projects in the projects stop's `platformOrder` get a 3D building on the planet; the rest appear as cards only.
- `education`, `skills` (each skill lights a crystal in the Skills garden), `achievements`, `contact`, `gallery`.
- `site.url`: the URL you deploy to. It's used for analytics; also update it in `index.html`, `public/robots.txt` and `public/sitemap.xml`.

Images live in `public/`:

| File | Used for |
| --- | --- |
| `profile-cutout.webp` | Landing card (transparent background, 732×1002) |
| `profile.webp` | About card (540×630) |
| `gallery/NN.webp`, `gallery/thumbs/NN.webp` | Gallery photos; list each one in `src/content/galleryPhotos.js` |
| `og-image.jpg` | Link preview image (1200×630) |
| `resume.pdf` | Résumé button. This one was generated from your content; replace it with your own PDF if you like |

## Contact form

The postcard form posts to the URL in `VITE_CONTACT_ENDPOINT`. To receive postcards, create a form with a service such as Formspree and add its URL to a `.env` file:

```
VITE_CONTACT_ENDPOINT=https://formspree.io/f/your-form-id
```

Without it, the postcard opens an email to the address in `content.contact.email`.

## Lantern Hill

Visitors can hang short notes as lanterns. In development, `dev/lantern-api.js` answers `/api/lanterns` and `/api/lantern` with an in-memory list. For production you need your own backend for those two routes (for example Vercel functions with a small database) that returns `{ lanterns: [{ id, message, name, country, at }] }` and accepts `POST { message, name, flag }`.

## Layout

- `src/main.jsx`: entry point. `src/App.jsx` handles routing: `#/<stop>[/<item>]`, `#/text` (text version), `#/lookdev`, `#debug`.
- `src/scene/`, `src/planet/`, `src/train/`, `src/track/`, `src/camera/`: the world, buildings, sky, train and camera.
- `src/ui/`: overlays (landing, cards, route bar, departure board, gallery, lanterns, postcard) with CSS modules.
- `src/state/`: Zustand stores. `src/debug/`: Leva debug panel.
