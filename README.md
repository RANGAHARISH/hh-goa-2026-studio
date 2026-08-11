# 🌴 Hacker House Goa 2026 — Holographic Builder Passport Studio

> **"Build in Goa, ship from paradise."** — `#FrameInGoa`

[![Next.js](https://img.shields.io/badge/Next.js-16.3-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Vitest](https://img.shields.io/badge/Vitest-Passed-6E9F18?style=for-the-badge&logo=vitest)](https://vitest.dev/)

A production-grade, mobile-first web application built for **Hacker House Goa 2026** (28–31 October 2026, Goa, India). The studio empowers builders to personalize, preview, and export collectible diplomatic passports, boarding passes, and PFP profile frames with interactive holographic foil shaders and fine SVG security printing stipples.

---

## ✨ Features

- 📜 **Canonical SVG Rendering Engine**: Single source of truth SVG renderer producing 1:1 pixel-identical live previews and high-resolution 2× PNG exports.
- 🎨 **Multiple Collectible Formats**:
  - **VIP Builder ID**: 3:4 portrait festival VIP badge (1080×1440 logical, 2160×2880 export).
  - **Boarding Pass**: Vintage flight ticket stub with seat assignment, barcode & MRZ strip (1080×566 logical).
  - **Profile Frame (PFP)**: Square avatar frame with Goan tropical arch ornament (1080×1080 logical).
- ✨ **Interactive Holographic Foil Shader**: Real-time metallic iridescent foil sweep that reacts dynamically to pointer position on desktop and shimmer on mobile.
- 🔒 **100% On-Device Privacy Architecture**: Photos are processed, cropped, and exported client-side inside the browser via HTML5 Canvas. Photos are never uploaded to any server unless explicitly published.
- 📸 **Photo Drag & Zoom Cropper**: Touch/mouse drag repositioning, zoom slider, crop reset, auto face-bias cover fit, and HEIC auto-conversion support.
- ⚡ **Official Stamp Physics & Confetti**: Animated "GOA LANDING - HH GOA 2026 / VERIFIED BUILDER" official rubber stamp slam with particle physics celebration.
- 🐦 **Share to X with `#FrameInGoa`**: Integrated Web Share API + X post composer fallback auto-injecting the mandatory `#FrameInGoa` contest hashtag.
- 🎯 **"Check the Hype" Easter Egg Modal**: Interactive Goa-builder hype meter gauge (*Chill* → *WARP SPEED* → *FULL SEND*), builder puns generator, and party confetti burst.
- 🆔 **Deterministic Safe Pass ID**: Automatically generates clean pass IDs (e.g. `HH26-7757GOA`) excluding ambiguous characters (`0`, `O`, `1`, `I`).

---

## 🛠️ Technology Stack

- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS + Custom Design Tokens (Goa Dark Green `#0a231a`, Passport Cream `#f7f4e9`, Electric Yellow `#ffe600`, Sunset Coral `#ff3b68`, Metallic Gold `#d4af37`)
- **Graphics Engine**: Pure Inline SVG Primitives + Canvas API Exporter
- **QR & Codecs**: `qrcode`, `heic2any` (lazy loaded), `canvas-confetti`
- **Database & API**: Prisma ORM with SQLite database (`dev.db`) + Zod validation schemas
- **Testing**: Vitest unit testing suite

---

## 🚀 Quick Start

### Prerequisites
- **Node.js**: v18.x or higher
- **npm**: v9.x or higher

### Installation

```bash
# 1. Clone repository
git clone https://github.com/RANGAHARISH/hh-goa-2026-studio.git
cd hh-goa-2026-studio

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to launch the studio.

---

## 🧪 Testing

Run the automated Vitest test suite covering Pass ID security, crop math, hashtag enforcement, and validation schemas:

```bash
npx vitest run
```

---

## 📦 Production Build

To build the optimized production bundle:

```bash
npx next build --webpack
```

To run the production server locally:

```bash
npm run start
```

---

## 📄 License

Created for **Hacker House Goa 2026**. Built by builders, for builders.
