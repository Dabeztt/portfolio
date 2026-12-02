# Bui Phat Dat — Developer Portfolio

Personal portfolio website built with **React**, **Vite**, and **Tailwind CSS** to showcase my skills, featured web & mobile projects, and contact information.

## Features

- **Responsive Design**: Mobile-friendly layout with collapsible navigation menu.
- **Light & Dark Mode**: Theme switcher with persistent preference saved in `localStorage`.
- **Animated Starfield Background**: Subtle twinkling stars and shooting meteors.
- **Interactive Skills Filter**: Filter technical skills by category (`All`, `Frontend`, `Backend`, `Tools`).
- **Featured Projects**: Project cards with tech tags and direct GitHub repository links.
- **Downloadable CV & Contact**: Direct CV download and social/contact links.

## Tech Stack

- [React 19](https://react.dev/)
- [Vite 6](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [React Router v7](https://reactrouter.com/)
- [Lucide React](https://lucide.dev/)

## Project Structure

```text
portfolio/
├── public/
│   ├── chibi/              # Chibi illustrations
│   ├── projects/           # Project preview thumbnails
│   ├── CV_BuiPhatDat.pdf   # Resume PDF
│   └── favicon.svg
├── src/
│   ├── Components/         # UI sections (Navbar, Hero, About, Skills, Projects, Contact, Footer)
│   ├── Pages/              # Route pages (Home, NotFound)
│   ├── lib/                # Utility helpers
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm

### Installation & Development

```bash
# Clone the repository
git clone https://github.com/Dabeztt/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Available Scripts

| Command           | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start Vite dev server with HMR           |
| `npm run build`   | Build production bundle to `dist/`       |
| `npm run preview` | Preview the production build locally     |
| `npm run lint`    | Run ESLint across the project            |

## Contact

- **Email**: [phatdat1495@gmail.com](mailto:phatdat1495@gmail.com)
- **GitHub**: [github.com/Dabeztt](https://github.com/Dabeztt)
- **LinkedIn**: [linkedin.com/in/phat-dat-610699322](https://www.linkedin.com/in/phat-dat-610699322/)
