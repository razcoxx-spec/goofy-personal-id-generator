# 🪪 Planet Earth Human ID Generator // No-Chip Edition

> **Official Earth Citizen & Vibe Pass Generator** — A funky, aesthetic double-sided 3D ID card generator inspired by Tyler, The Creator's *Call Me If You Get Lost* (CMIYGL) passport visual identity.

![Human ID Generator](https://img.shields.io/badge/Vibe-100%25%20Organic-success?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)
![HTML5 / Canvas / Vanilla JS](https://img.shields.io/badge/Tech-Vanilla%20JS%20%7C%20HTML5%20Canvas%20%7C%203D%20CSS-orange?style=for-the-badge)

---

## ✨ Features

- **🪪 Dual-Sided 3D Interactive Card (No Chip)**:
  - **Front Face**: Citizen profile with vintage photo corners, 8 retro filters, official stamps (*VERIFIED HUMAN*, *100% ORGANIC*, *ALIEN APPROVED*, etc.), and live touch/mouse signature pad.
  - **Back Face**: Goofy Human dossier with certified superpower, fatal kryptonite, hyperfixation, fluid fuel type, daily screen time, human return instructions, and machine-readable passport MRZ code.
  - **3D Physics**: Real-time perspective tilt with dynamic specular holographic lighting, smooth flip (<kbd>Space</kbd> or click), and **Dual-View** side-by-side mode.
- **🎨 10 Aesthetic Themes & 5 Tactile Textures**:
  - *CMIYGL Pastel Sand, Brat Acid Lime, Y2K Bubblegum Pop, Cosmic Lavender, 70s Retro Sunset, 90s OS Teal, Matcha Botanical, Midnight Chrome, Lemon Sky, Cherry Cola*.
  - *Vintage Cardstock, Passport Leatherette, Rainbow Holographic Sheen, Retro Halftone Dots, Modern Smooth*.
  - Full custom hex color pickers for Base, Accent, Ink, and Stamps.
- **📸 Photo Studio & Avatars**:
  - Custom photo upload with pan X/Y and zoom (50%–250%).
  - 8 Retro filters (*Vintage Grain, Polaroid, 90s Camcorder, Cyber Glow, Brat Acid, Film Noir, Halftone Dots, Clean*).
  - 8 Built-in quirky illustrated SVG avatars (*Tyler CMIYGL, Derpy Cat, Chill Alien, Capybara, Fancy Duck, Melting Pop, Pixel Dude, Friendly Ghost*).
- **✨ Draggable Stickers & Web Audio SFX**:
  - 24 slap-on stickers with click-to-rotate, scale, and double-click-to-remove.
  - Synthesized Web Audio API sound effects for tactile clicks, card flips, and stamp thuds.
- **🎲 1-Click "Randomize Vibe" Generator**:
  - Instantly generates hilarious personas with hundreds of curated quirks.
- **💾 Multi-Format High-Res Canvas Exporter**:
  - **Download Dual Pass (PNG)**: 2400 × 1600 px combined poster with front & back cards.
  - **Download Front / Back PNG**: 1600 × 1000 px individual high-res cards.
  - **Copy to Clipboard** & **Print Card Layout**.

---

## 🚀 Quick Start / Local Setup

No external dependencies or build tools required — pure Vanilla HTML5, CSS3, and JavaScript!

### 1. Clone the Repository
```bash
git clone https://github.com/<your-username>/human-id-generator.git
cd human-id-generator
```

### 2. Run Locally
Open `index.html` directly in your browser, or start a local server:

**Using Python:**
```bash
python3 server.py 8085
```
Then visit **`http://localhost:8085`**.

**Or using any static file server:**
```bash
npx serve .
```

---

## 🌐 Deploy to GitHub Pages (1-Click Free Hosting)

1. Push this repository to GitHub.
2. Go to your repository **Settings** → **Pages**.
3. Under **Branch**, select `main` (or `master`) and folder `/ (root)`.
4. Click **Save** — your Human ID generator will be live at `https://<your-username>.github.io/<repo-name>/`!

---

## 📂 Project Structure

```
├── index.html        # Main HTML5 layout, 3D viewport, and 6 studio tabs
├── style.css         # 3D CSS engine, responsive styles, themes, and textures
├── app.js            # State management, 3D physics, photo pipeline, canvas export
├── server.py         # Local Python preview server
├── .gitignore        # Git ignore rules
└── README.md         # Documentation
```

---

## 📜 License

MIT License — Feel free to use, customize, and share your Human ID!
