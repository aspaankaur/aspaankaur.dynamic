# Aspaan Kaur - Portfolio

A responsive personal portfolio for Aspaan Kaur, a Computer Science & Engineering
student in Bengaluru, India. The site showcases full-stack and cloud projects,
AWS community leadership, cybersecurity certification, skills, education, and
professional links.

## Features

- Responsive portfolio sections for projects, experience, certifications, skills,
  education, and contact information
- Dark theme by default with a saved light/dark preference
- Sticky navigation, mobile menu, and section links
- Scroll reveal animations with reduced-motion support
- Portfolio content centralized in a single data file
- SEO metadata for the portfolio profile
- 404 and application error states

## Tech Stack

- [TanStack Start](https://tanstack.com/start) and [TanStack Router](https://tanstack.com/router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Vite](https://vite.dev/)
- [Radix UI](https://www.radix-ui.com/) and [Lucide React](https://lucide.dev/)
- [Vitest](https://vitest.dev/) and [Testing Library](https://testing-library.com/)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 20 or later
- npm or Bun

### Installation

```sh
git clone <repository-url>
cd violet-sevenfold-portfolio
npm install
```

### Run Locally

```sh
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Available Scripts

```sh
npm run dev        # Start the development server
npm run build      # Create a production build
npm run preview    # Preview the production build locally
npm run lint       # Run ESLint
npm run format     # Format the repository with Prettier
npm run test       # Run the Vitest suite once
npm run test:watch # Run Vitest in watch mode
```

## Project Structure

```text
src/
├── components/
│   ├── portfolio/    # Portfolio sections, navigation, icons, and reveals
│   └── ui/           # Reusable UI components
├── lib/
│   └── portfolio-data.ts  # Links, projects, experience, skills, and education
├── routes/
│   ├── __root.tsx    # Application shell and metadata
│   └── index.tsx     # Main portfolio route
└── test/             # Application routing tests
```

## Updating Portfolio Content

Update portfolio copy in [`src/lib/portfolio-data.ts`](src/lib/portfolio-data.ts).
Section layout and presentation live in
[`src/components/portfolio/sections.tsx`](src/components/portfolio/sections.tsx)
and [`src/components/portfolio/site-nav.tsx`](src/components/portfolio/site-nav.tsx).

Theme defaults and metadata are configured in
[`src/routes/__root.tsx`](src/routes/__root.tsx), while the main page composition
is in [`src/routes/index.tsx`](src/routes/index.tsx).

## Links

- [LinkedIn](https://www.linkedin.com/in/aspaankaur)
- [GitHub](https://github.com/aspaankaur)
