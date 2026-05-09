# Portfolio Website

A modern, production-ready portfolio website built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **React**.

## Features

- **Frontend:**
  - Responsive design that works on all devices
  - Smooth scroll navigation with active section highlighting
  - Animated hero section with gradient backgrounds
  - Project showcase with hover effects
  - Contact form with validation
  - SEO optimized with metadata
  - Clean, modern UI with Tailwind CSS

- **Backend:**
  - API route for contact form submission (`/api/contact`)
  - Input validation and error handling
  - Ready to integrate with email services (Resend, SendGrid, etc.)
  - Ready to integrate with databases (Prisma, MongoDB, etc.)

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| Next.js 14 | React framework with App Router |
| TypeScript | Type safety |
| Tailwind CSS | Utility-first styling |
| Lucide React | Icons |
| Node.js | Runtime environment |

## Project Structure

```
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts      # Backend API endpoint
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout with metadata
│   └── page.tsx              # Main page composing all sections
├── components/
│   ├── Navbar.tsx            # Navigation with mobile menu
│   ├── Hero.tsx              # Hero/landing section
│   ├── About.tsx             # About me + skills
│   ├── Projects.tsx          # Project showcase grid
│   ├── Contact.tsx           # Contact form + info
│   └── Footer.tsx            # Footer with links
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## Customization

### Personal Info
Edit the components to update:
- Name and title in `Hero.tsx`
- About text in `About.tsx`
- Skills in `About.tsx`
- Projects in `Projects.tsx`
- Contact info in `Contact.tsx`
- Social links in `Navbar.tsx` and `Footer.tsx`
- Metadata in `app/layout.tsx`

### Contact Form Backend
The contact form API is ready to integrate with your preferred service. Open `app/api/contact/route.ts` and follow the comments to connect:
- **Email services:** Resend, SendGrid, AWS SES
- **Database:** PostgreSQL, MongoDB, etc.
- **Webhooks:** Zapier, Make, etc.

## Deployment

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Other Platforms
- **Netlify:** Connect your GitHub repo
- **Railway:** Deploy with `railway up`
- **Docker:** Build and run the Next.js container

## License

MIT License - feel free to use this for your own portfolio!
