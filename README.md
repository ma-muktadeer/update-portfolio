# Muktadeer | Digital Architect Portfolio

A modern, highly-polished, and animated personal portfolio built for **Muktadeer** – showcasing a blend of logic and aesthetics. Powered by Angular and styled entirely with Tailwind CSS using the official Stitch Custom Design system.

![Portfolio Preview Showcase](https://lh3.googleusercontent.com/aida-public/AB6AXuDnd-uXAQg0jtzVlomJU98gcaRQKG1qxXzERdytUDFrNaKBHB3P_YZLsbISv8_tNNFJa_VAv1_hY-xwGoMsZjxK9pnUi8lw-Xd8wo2H_1CWk1GHJM0coREiaLmtWhd6x5fDQze4lHDSd9NuXwuqsCJOlqKBAqHv26Rj_I6nYHM5S6aHZ3Ytz4fvUwU3wxVI5Z3lZ7Gl6WvBGdhEzvkx-IM39Z0hXKlaVuWxhwQuvTJXjyQyDdthyqs4bMnTCXGIy4HQt9JKSBNKhw)

## 🌟 Key Features

*   **Modern Aesthetics**: Glassmorphism navbar, rich gradients (`.hero-gradient`), and premium dark-mode custom tokens.
*   **Bento Grid Architecture**: Skilful display of frontend, backend, tools, and methodologies in an elegant masonry-style grid.
*   **Scroll & Viewport Animations**: Integrated `AOS` (Animate On Scroll) for high-end, smooth element reveals (fade-up, zoom-in, stagger delays) and Tailwind custom keyframes (spin, ping).
*   **Best-in-Class SEO**: Implemented Angular's `Meta` and `Title` services to dynamically load OpenGraph descriptors, keywords, and author tags for pristine crawler visibility.
*   **Responsive Excellence**: Distinct layout transformations from Desktop to Mobile, featuring a fully functional sticky bottom navigation bar specifically tailored to touch-screen ergonomics.

---

## 🛠️ Tech Stack

*   **Framework:** Angular v20
*   **Styling:** Tailwind CSS (Custom Configuration)
*   **Interactivity & Animation:** CSS / Angular Meta API / AOS Library
*   **Fonts/Typography:** Inter & Manrope (Google Fonts)
*   **Icons:** Google Material Symbols (Outlined)

---

## 🚀 Getting Started

### Prerequisites
Make sure you have Node.js installed, then install the dependencies:

```bash
npm install
npm install -g @angular/cli
```

### Development Server
Run the local development server:
```bash
npm run start
```
Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

### Build Production Version
```bash
npm run build
```
The build artifacts will be stored in the `dist/` directory, thoroughly optimized and minified for deployment.

---

## 💡 Customization & Modification

1.  **Tailwind Settings**: The primary color tokens, dynamic surfaces, and font-families are declared in `tailwind.config.js`. You can tweak the entire palette effortlessly.
2.  **SEO Metadata**: Navigate to `src/app/app.ts` to update any of the Open Graph titles, Site descriptions, or Twitter cards.
3.  **AOS Configuration**: Initialization options such as animation speed and view-offsets can be found within the `ngOnInit` hook in `app.ts`.

---
*Designed & Delivered with 💙 by Antigravity*
