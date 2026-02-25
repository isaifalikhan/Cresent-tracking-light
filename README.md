# Crescent Tracking (Pvt) Ltd Website

A modern, premium Next.js website for Crescent Tracking - Pakistan's leading fleet and asset tracking solutions provider.

## Features

- **Modern Tech Stack**: Next.js 14+ with App Router, TypeScript, TailwindCSS
- **Premium UI/UX**: Clean, spacious design with smooth animations
- **Responsive Design**: Fully responsive across all devices
- **Smooth Animations**: Framer Motion, GSAP ScrollTrigger, and Lenis smooth scrolling
- **SEO Optimized**: Proper metadata, OpenGraph, Twitter cards, sitemap
- **Accessibility**: Focus states, aria labels, semantic HTML
- **Form Validation**: Zod + React Hook Form for contact form

## Pages

1. **Home** - Hero, Benefits, Solutions, Industries, Testimonials, Pricing, FAQ
2. **About** - Company story, mission, values, timeline
3. **Services** - Detailed service offerings
4. **Industries** - Industry-specific solutions
5. **Solutions** - Complete tracking solutions catalog
6. **Pricing** - Transparent pricing plans
7. **Case Studies** - Success stories and results
8. **Blog** - Articles and insights
9. **Contact** - Form with validation, WhatsApp integration
10. **Privacy Policy** - Legal documentation
11. **Terms of Service** - Legal documentation

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion, GSAP + ScrollTrigger
- **Smooth Scroll**: @studio-freight/lenis
- **Forms**: React Hook Form + Zod
- **Carousel**: Embla Carousel
- **Icons**: Lucide React
- **SEO**: next-sitemap

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd crescent-tracking
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

The static files will be generated in the `dist` folder.

## Project Structure

```
crescent-tracking/
├── app/                    # Next.js App Router
│   ├── sections/          # Home page sections
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── industries/        # Industries page
│   ├── solutions/         # Solutions page
│   ├── pricing/           # Pricing page
│   ├── case-studies/      # Case Studies page
│   ├── blog/              # Blog pages
│   ├── contact/           # Contact page
│   ├── privacy/           # Privacy Policy
│   ├── terms/             # Terms of Service
│   ├── api/contact/       # Contact API route
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   └── animations/       # Animation components
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions
│   ├── utils.ts          # Helper functions
│   └── validations.ts    # Zod schemas
├── public/               # Static assets
├── tailwind.config.ts    # Tailwind configuration
├── next.config.mjs       # Next.js configuration
└── package.json          # Dependencies
```

## Design System

### Colors

- **Primary (Brand Green)**: `#0D4A3E`
- **Accent (Brand Red)**: `#DC2626`
- **Background**: White + Slate grays
- **Text**: Slate 900 (headings), Slate 600 (body)

### Typography

- **Font Family**: Inter (Google Fonts)
- **Headings**: Bold, tight letter-spacing
- **Body**: Regular, comfortable line-height

### Animations

- **Scroll Reveal**: Fade in from bottom with stagger
- **Hover Effects**: Subtle scale and shadow transitions
- **Route Lines**: SVG path animations on scroll
- **Stats Counter**: CountUp animation on viewport entry

## SEO Configuration

- Meta tags for each page
- OpenGraph and Twitter card support
- Structured data ready
- Sitemap generation (next-sitemap)
- Robots.txt configuration

## Performance

- Static site generation (SSG)
- Optimized images with next/image
- Code splitting by route
- Minimal JavaScript bundle
- Lighthouse-optimized

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Copyright © 2024 Crescent Tracking (Pvt) Ltd. All rights reserved.

## Contact

For questions or support, contact us at:
- Email: info@crescenttracking.com
- Phone: +92 300 123 4567
