<div align="center">

<img src="./public/icons/icon-192.png" alt="Akshay Planet Emblem" width="84" height="84" />

# Akshay Jadhav — Portfolio Planet

### *A miniature low-poly 3D planet with a train that stops at every chapter of my journey.*

<p>
  <a href="https://akshay-planet.vercel.app">
    <img src="https://img.shields.io/badge/Live%20Portfolio-akshay--planet.vercel.app-F4CF57?style=for-the-badge&logo=vercel&logoColor=19162D&labelColor=19162D" alt="Live Portfolio" />
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/License-All%20Rights%20Reserved-E05D44?style=for-the-badge&labelColor=19162D" alt="All Rights Reserved" />
  </a>
  <a href="./CODE_OF_CONDUCT.md">
    <img src="https://img.shields.io/badge/Code%20of%20Conduct-Read-6C63FF?style=for-the-badge&labelColor=19162D" alt="Code of Conduct" />
  </a>
</p>

<p>
  <img src="https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react&logoColor=white&labelColor=19162D" alt="React 19" />
  <img src="https://img.shields.io/badge/Three.js-0.187-FFFFFF?style=flat-square&logo=threedotjs&logoColor=white&labelColor=19162D" alt="Three.js" />
  <img src="https://img.shields.io/badge/React%20Three%20Fiber-9.8-19162D?style=flat-square&logo=react&logoColor=F4CF57&labelColor=19162D" alt="R3F" />
  <img src="https://img.shields.io/badge/GSAP-3.15-88CE02?style=flat-square&logo=greensock&logoColor=white&labelColor=19162D" alt="GSAP" />
  <img src="https://img.shields.io/badge/Zustand-5.1-F4CF57?style=flat-square&labelColor=19162D" alt="Zustand" />
  <img src="https://img.shields.io/badge/Vite-8.4-646CFF?style=flat-square&logo=vite&logoColor=white&labelColor=19162D" alt="Vite 8" />
</p>

<br />

<a href="https://akshay-planet.vercel.app">
  <img src="./public/og-image.jpg" alt="Akshay Jadhav 3D Portfolio Planet Preview" width="880" />
</a>

<br />
<br />

**[Explore Live Site](https://akshay-planet.vercel.app)** · **[LinkedIn](https://www.linkedin.com/in/akshay-jadhav-9121471b9)** · **[GitHub](https://github.com/akshayjadhav237237-cmd)** · **[LeetCode](https://leetcode.com/u/Akshay237237/)** · **[X](https://x.com/_AkshayJadhav_)** · **[Email](mailto:akshayjadhav237237@gmail.com)**

</div>

---

> [!CAUTION]
> **PROPRIETARY COPYRIGHT — ALL RIGHTS RESERVED (`Copyright (c) 2026 Akshay Jadhav`)**  
> This repository is published **strictly for read-only portfolio inspection and evaluation**. You may **not** copy, clone for reuse, modify, rebrand, redistribute, or use automated/AI tools to replicate or adapt this codebase without explicit written permission from **Akshay Jadhav**.  
> See **[LICENSE](./LICENSE)**, **[COPYRIGHT.md](./COPYRIGHT.md)**, and **[CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)**.

---

## About the World

**Portfolio Planet** turns a developer portfolio into a living, explorable 3D miniature globe. A stylized train rides an orbital track wrapped around a procedural low-poly planet—passing through biomes, tunnels, floating lanterns, clouds, and custom architectural landmarks as it carries you from stop to stop.

- **Orbital Railway & Camera Rig:** Smooth spline-guided train physics with tunnels, chimney puffs, and cinematic camera framing tuned per stop.
- **Procedural Low-Poly Planet:** Multi-biome terrain, heightfields, rocks, vegetation, swamp, instanced props, and dynamic sky lighting.
- **Interactive Landmarks & Crystals:** Experience buildings, Project structures, an Observatory with glowing crystals for each skill, Trophy Hall, Gallery House, and Post Office.
- **Lantern Hill & Postcard Mail:** Visitors can hang floating notes on Lantern Hill or send postcards via the Post Office stop.
- **Accessible & Adaptive:** Includes a full **Text Mode** (`#/text`), reduced-motion support, keyboard focus trapping, and adaptive GPU performance scaling.

---

## The 9 Train Stops

Every section of the portfolio sits at its own station around the globe:

| Stop | Station | 3D Landmark | Route |
| :---: | :--- | :--- | :--- |
| `0` | **Home Station** | Home Station | `#/home` |
| `1` | **About Me** | Cottage | `#/about` |
| `2` | **Education** | Campus Hall | `#/education` |
| `3` | **Experience** | Relay Station · Vault · Office Tower | `#/experience` |
| `4` | **Projects** | DispatchAI · CivicaX Landmarks | `#/projects` |
| `5` | **Skills** | Observatory & Skill Crystals | `#/skills` |
| `6` | **Achievements & Leadership** | Trophy Hall | `#/achievements` |
| `7` | **Gallery** | Gallery House | `#/gallery` |
| `8` | **Contact** | Post Office & Mail Plane | `#/contact` |

Special views: **`#/text`** (clean accessible text portfolio) · **`#/lookdev`** (3D asset look-dev view) · **`#debug`** (Leva scene inspector).

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Core & UI** | React `19.3`, Vite `8.4`, CSS Modules |
| **3D & Shaders** | Three.js `0.187`, React Three Fiber `9.8`, Drei `10.7`, Postprocessing `3.2` |
| **Motion & State** | GSAP `3.15`, Zustand `5.1` |
| **Typography** | Space Grotesk, Sora, Plus Jakarta Sans, JetBrains Mono (`@fontsource-variable`) |
| **Hosting** | Vercel (`akshay-planet.vercel.app`) |

---

## Architecture

```text
akshay-planet/
├── index.html                  # App shell, SEO, OpenGraph & JSON-LD metadata
├── vite.config.js              # Vite + React + dev lantern API (sourcemap disabled)
├── LICENSE                     # Proprietary — All Rights Reserved
├── COPYRIGHT.md                # Intellectual property & anti-plagiarism policy
├── CODE_OF_CONDUCT.md          # Community & IP respect standards
├── public/                     # Static portraits, gallery WebPs, icons, og-image, résumé
├── dev/
│   └── lantern-api.js          # Local Vite dev middleware for /api/lanterns & /api/lantern
└── src/
    ├── App.jsx                 # Root router (#/<stop>, #/text, #/lookdev, #debug)
    ├── PlanetApp.jsx           # 3D Canvas, scene orchestration & overlays
    ├── content/                # Profile, stops, jobs, projects, skills, gallery metadata
    ├── planet/                 # Biomes, noise, heightfields, mesh, vegetation, landmarks
    ├── train/                  # Consist, physics, trips, runtime & tunnels
    ├── track/                  # Orbital track geometry & spline math
    ├── scene/                  # R3F scene components, CameraRig, LanternHill, Clouds
    ├── camera/                 # Framing helpers per stop
    ├── ui/                     # Glassmorphic cards, DepartureBoard, RouteBar, TextMode
    ├── state/                  # Zustand stores
    └── hooks/                  # Viewport, focus trap, reduced motion & visibility hooks
```

---

## Local Preview (Read-Only Evaluation)

If you have been granted permission to run a local evaluation build:

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # production build into dist/
```

<details>
<summary><strong>Optional environment & backend endpoints (Contact Form & Lantern Hill)</strong></summary>

- **Contact Postcard (`VITE_CONTACT_ENDPOINT`):** Set `VITE_CONTACT_ENDPOINT` in `.env` (for example, a Formspree endpoint) to accept postcard submissions; otherwise it falls back to `mailto:akshayjadhav237237@gmail.com`.
- **Lantern Hill API:** In development, `dev/lantern-api.js` serves `/api/lanterns` (`GET`) and `/api/lantern` (`POST`) in memory. Production deployments can back these endpoints with serverless functions returning `{ lanterns: [{ id, message, name, country, at }] }`.

</details>

---

<div align="center">

**Copyright (c) 2026 Akshay Jadhav. All Rights Reserved.**  
Crafted in Pune, India · [akshayjadhav237237@gmail.com](mailto:akshayjadhav237237@gmail.com)

</div>
