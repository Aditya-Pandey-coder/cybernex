# CYBERNEX — Futuristic Cyborg Interface

CYBERNEX is a responsive, futuristic landing-page experience inspired by cybernetic systems, neural networks, and sci-fi command interfaces.

The project was created as an **IIT Bombay Student Ambassador frontend demonstration**. It focuses on creative UI/UX, immersive visual effects, smooth navigation, and a consistent cyborg-inspired design language.

## Live Experience

CYBERNEX presents a fictional cybernetic command system through a main landing page and five interactive dashboard sections:

- **Protocol** — Core mission and operating principles
- **Systems** — System capabilities and technical modules
- **Augments** — Cybernetic enhancements and upgrades
- **Field Ops** — Active missions and operational data
- **Verify** — Identity verification and secure system access

## Key Features

- Responsive design for desktop, tablet, and mobile
- Futuristic cyborg-themed user interface
- Dark void background with neon cyan and teal accents
- Animated neural-network canvas
- Interactive mouse-parallax effects
- Glitch-style typography
- Scanline and digital overlay effects
- Cybernetic dashboard cards
- Status indicators and data panels
- Cinematic imagery with cyan overlays
- Smooth navigation between pages
- Consistent shared design across all dashboards

## Pages and Routes

| Page | Route | Description |
|---|---|---|
| Home | `/` | Main CyberNex landing page and system introduction |
| Protocol | `/protocol` | Mission, principles, and protocol information |
| Systems | `/systems` | Overview of system modules and capabilities |
| Augments | `/augments` | Cybernetic enhancements and upgrade modules |
| Field Ops | `/field-ops` | Mission data and operational interface |
| Verify | `/verify` | Secure identity and connection verification |

## Technology Stack

- **React 19**
- **Vite**
- **TypeScript**
- **Tailwind CSS v4**
- **React Router**
- **HTML Canvas**
- **Unsplash imagery**

## Design System

The interface uses a consistent cybernetic visual language across every page.

### Colors

- **Void Black:** `#00050a`
- **Neon Cyan:** `#00ffcc`
- **Dark Panels:** Transparent blue-black surfaces
- **Primary Text:** White and light cyan
- **Secondary Text:** Muted gray and teal

### Typography

- **Sora** — Main headings
- **Hanken Grotesk** — General interface text
- **JetBrains Mono** — System labels, technical data, and status information

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- pnpm

### Installation

Clone the repository and enter the project directory:

```bash
git clone <your-repository-url>
cd <your-project-folder>
Install the dependencies:

pnpm install
Start the development server:

pnpm dev
Open the local URL shown in the terminal.

Production Build
Create an optimized production build:

pnpm build
The generated production files will be available inside the dist directory.

To preview the production build locally:

pnpm preview
Running the Exported ZIP
If you are using the exported cybernex-site.zip file, extract it first.

Do not open index.html directly from the file system because the project uses React Router. Instead, serve the extracted folder using a local web server.

For example:

python3 -m http.server 8080
Then open:

http://localhost:8080
Deployment
The project can be deployed using platforms such as:

Netlify
Vercel
Cloudflare Pages
GitHub Pages
Any static hosting provider
React Router Configuration
Because the project uses client-side routing, the hosting platform must redirect unknown routes to index.html.

For Netlify, add a _redirects file inside the public directory:

/* /index.html 200
This allows routes such as /protocol, /systems, and /field-ops to work correctly after deployment or page refresh.

Project Structure
src/
├── components/
│   └── shared.tsx
├── pages/
│   ├── Home.tsx
│   ├── Protocol.tsx
│   ├── Systems.tsx
│   ├── Augments.tsx
│   ├── FieldOps.tsx
│   └── Verify.tsx
├── App.tsx
├── main.tsx
└── index.css
Project Objective
The main objective of CYBERNEX was to design and develop a responsive frontend based on a futuristic cyborg theme.

Rather than creating a conventional landing page, the project presents the website as an immersive digital command system. Every screen uses consistent colors, typography, visual effects, and interface components to create a unified user experience.

Future Improvements
Possible future enhancements include:

User authentication
Real-time system data
Additional dashboard modules
Advanced page transitions
Sound and interface feedback
Backend and database integration
Customizable user profiles
Mission tracking functionality
Accessibility improvements
Author
Aditya Pandey

Created as an IIT Bombay Student Ambassador frontend demonstration.

Acknowledgements
Unsplash for visual assets
React and Vite for the frontend framework
Tailwind CSS for the styling system
Open-source libraries and tools used throughout the project
CYBERNEX: Enter the network. Upgrade the system. Define the future.
