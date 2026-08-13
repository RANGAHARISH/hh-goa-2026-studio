# 🌴 Hacker House Goa 2026 — Holographic Builder Passport Studio

> **"Build in Goa, ship from paradise."** — `#FrameInGoa`

[![Next.js](https://img.shields.io/badge/Next.js-16.3-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Vitest](https://img.shields.io/badge/Vitest-Passed-6E9F18?style=for-the-badge&logo=vitest)](https://vitest.dev/)

A production-grade, mobile-first web application built for **Hacker House Goa 2026** (28–31 October 2026, Goa, India). The studio empowers builders to personalize, preview, and export a high-fidelity collectible **VIP Builder ID Card** with interactive holographic foil shaders and pixel-perfect text/photo alignment.

---

## ✨ Features

- 📜 **Premium VIP Builder ID Card**: 3:2 landscape high-resolution VIP ID card template (1536×1024 viewBox).
- 🎨 **Pixel-Perfect Alignment Engine**: Text field values and profile image automatically fit directly on the designated printed lines and circular frame.
- ⚡ **Official Stamp Slam Animation**: A permanent official circular **`VERIFIED BUILDER 2026 PASS`** seal stamps directly beside your profile photo.
- ✨ **Interactive Holographic Foil Shader**: Real-time metallic iridescent foil sweep that reacts dynamically to pointer position on desktop and shimmer on mobile.
- 🔒 **100% On-Device Privacy Architecture**: Photos are processed, cropped, and exported client-side inside the browser.
- 📸 **Photo Drag & Zoom Cropper**: Touch/mouse drag repositioning, zoom slider, crop reset, and transparent upload container.
- 🐦 **Share to X**: Integrated X post composer prefilled with custom template.

---

## 🛠️ Technology Stack

- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript
- **Graphics Engine**: Pure Inline SVG Primitives + Canvas API Exporter
- **QR & Codecs**: `qrcode`, `heic2any` (lazy loaded), `canvas-confetti`
- **Testing**: Vitest unit testing suite

---

## 🚀 Quick Start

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

Open [http://localhost:3000](http://localhost:3000) in your browser.
