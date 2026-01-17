# ReadingStinks Landing Page

A brutalist-style landing page for ReadingStinks - Transform Documents into Audiobooks.

## Features

- **Next.js 15.5.7** - Latest App Router
- **React 19** - Latest React features
- **Tailwind CSS 4** - Modern utility-first CSS
- **TypeScript** - Type-safe development
- **Framer Motion** - Smooth animations
- **Brutalist Design** - Bold, statement-making aesthetic

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the landing page.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
readingstinks-web/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page
│   │   └── globals.css         # Global styles
│   ├── components/
│   │   └── sections/           # Landing page sections
│   │       ├── navigation.tsx
│   │       ├── hero.tsx
│   │       ├── scroll-indicator.tsx
│   │       ├── how-it-works.tsx
│   │       ├── features-grid.tsx
│   │       ├── faq.tsx
│   │       ├── cta-final.tsx
│   │       └── footer.tsx
│   └── lib/
│       └── utils.ts            # Utility functions
├── public/                      # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.ts
└── postcss.config.mjs
```

## Sections

1. **Navigation** - Sticky header with app download buttons
2. **Hero** - Bold statement section with floating elements
3. **How It Works** - 3-step process explanation
4. **Features Grid** - Interactive feature cards
5. **FAQ** - Frequently asked questions
6. **CTA Final** - Final call-to-action with download buttons
7. **Footer** - Links and contact information

## Customization

### Colors

Update the color scheme in `src/app/globals.css`:

```css
:root {
  --background: 0 0% 0%;
  --foreground: 0 0% 100%;
  --primary: 262 83% 58%;      /* Purple */
  --primary-foreground: 0 0% 100%;
}
```

### Content

- Update navigation links in `src/components/sections/navigation.tsx`
- Modify hero text in `src/components/sections/hero.tsx`
- Add/remove features in `src/components/sections/features-grid.tsx`
- Update FAQ items in `src/components/sections/faq.tsx`

## Assets Needed

The following images should be added to the `/public` directory:

- `logo.png` - ReadingStinks logo (48x48px recommended)
- `app-store-badge.png` - Apple App Store download badge
- `google-play-badge.png` - Google Play Store download badge

## Deployment

### Netlify

```bash
npm run build
```

Deploy the `.next` output folder to Netlify.

### Vercel

```bash
vercel
```

Or connect your GitHub repository for automatic deployments.

## License

Copyright © 2026 ReadingStinks
