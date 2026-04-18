# M. A. Muktadeer - Senior Software Developer Portfolio

This is the professional, animated, and natively Server-Side Rendered (SSR) Angular portfolio for **M. A. Muktadeer**, a Full Stack Developer specializing in Angular, Spring Boot, and Enterprise Systems Architecture. 

Built with an architectural focus on performance, best-in-class SEO, and standalone modular code.

## Connect
*   **LinkedIn**: [https://www.linkedin.com/in/ma-muktadeer](https://www.linkedin.com/in/ma-muktadeer)
*   **GitHub**: [https://github.com/ma-muktadeer](https://github.com/ma-muktadeer)
*   **Email**: [muktadeer.ru@gmail.com](mailto:muktadeer.ru@gmail.com)

## Tech Stack
*   **Core Framework**: Angular v19 Standalone
*   **Styling**: Tailwind CSS v3.4.0 (Custom design system implementation)
*   **Rendering**: 100% Server-Side Rendered (Angular SSR + Prerendering)
*   **Animations**: AOS (Animate On Scroll) + Custom Keyframes
*   **SEO Optimization**: Dynamic Meta Tags, `sitemap.xml`, and `robots.txt`

## 100% SEO Implementation
This project has been meticulously configured for organic search discovery:
1. **SSR Prerendering**: Resolves all UI modules to flat HTML elements at build time so search engines can read content instantly.
2. **Dynamic Metadata Injection**: Pages individually push custom `<title>` and `<meta name="description">` tags securely down the Node.js rendering pipeline containing the keyword "Muktadeer", linking your individual pages optimally for target search queries.
3. **Structured Indexing Assets**: Includes a global `robots.txt` mapping crawler scopes uniquely optimized through an updated `sitemap.xml` dictating high priority domains over standard tabs.

## Project Structure
*   `src/app/components/navbar`: Global navigation layout with desktop/mobile adaptive states.
*   `src/app/components/home`: Main landing layout featuring the dynamic Hero grid design.
*   `src/app/components/work`: Immersive grid map showcasing enterprise-grade implementations.
*   `src/app/components/skills`: Detailed list containing complex technology proficiencies mapping to an interactive Bento grid.
*   `src/app/components/contact`: High-end static email/form configuration endpoints natively pre-loading map data.
*   `src/app/components/footer`: Global semantic footer details.

## Development Server
Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Build
Run `ng build` to build the application. The build artifacts will be stored in the `dist/` directory.

Since this builds natively via Angular SSR, your output will contain robust `server`, `browser`, and prerendered HTML nodes perfectly fit to ship out to Edge deployments like AWS Amplify, Vercel, or Firebase Hosting.

---
© Crafted by M. A. Muktadeer
